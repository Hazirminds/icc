"use client"

// Gemini Live session for the AI navigator: microphone in, spoken answers out, and tool calls that
// operate the website (see actions.ts). Ported from the earlier ICC voice-guide project (voice/guide.ts),
// without its orb and custom UI; the receptionist panel shows the conversation instead.
// It lives outside React so a conversation survives page changes.

import { act } from "./actions"

const WS = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token="
const HELLO = "[The visitor has just started talking to you. Greet them with Assalamu alaikum and, in one short sentence, offer to help them find anything on the website. Use no tools.]"

export type LiveState = "off" | "connecting" | "listening" | "thinking" | "speaking"
type Events = {
  state: (s: LiveState) => void
  /** a finished line from the visitor or the AI */
  line: (who: "me" | "bot", text: string) => void
  /** the line being spoken right now, for a live caption */
  caption: (text: string) => void
  /** an action changed the page (close the panel so the visitor can see it) */
  acted: (name: string) => void
}

let ws: WebSocket | null = null
let connecting: Promise<void> | null = null
let downUntil = 0
let outCtx: AudioContext | null = null
let playAt = 0
let playing: AudioBufferSourceNode[] = []
let micStream: MediaStream | null = null
let micCtx: AudioContext | null = null
let youSaid = ""
let aiSaid = ""
let turnOver = true
let idleTimer = 0
let greeted = false
let queue: Promise<unknown> = Promise.resolve()
let on: Events | null = null
let state: LiveState = "off"
let muted = false // typed chat: keep the words, skip the audio

const setState = (s: LiveState) => {
  if (state === s) return
  state = s
  on?.state(s)
}
const b64 = (bytes: Uint8Array) => {
  let s = ""
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s)
}
const send = (msg: object) => {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg))
}
const touch = () => {
  window.clearTimeout(idleTimer)
  idleTimer = window.setTimeout(() => stopLive(), 90_000)
}
const PAGE_ACTIONS = new Set(["open_page", "open_menu", "show_prayer", "show_jummah", "go_to_section", "find_on_page", "click", "scroll_page", "connect_person"])

/* ───── audio out ───── */
function unlockAudio() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!outCtx && AC) outCtx = new AC()
  if (outCtx?.state === "suspended") outCtx.resume()
}
function hush() {
  playing.forEach((n) => {
    try {
      n.stop()
    } catch {}
  })
  playing = []
  playAt = 0
}
function play(data: string, mime: string) {
  if (!outCtx || muted) return
  const bin = atob(data)
  const n = bin.length >> 1
  const rate = Number(/rate=(\d+)/.exec(mime || "")?.[1] || 24000)
  if (!n) return
  const buf = outCtx.createBuffer(1, n, rate)
  const ch = buf.getChannelData(0)
  for (let i = 0; i < n; i++) {
    const v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8)
    ch[i] = (v >= 32768 ? v - 65536 : v) / 32768
  }
  const src = outCtx.createBufferSource()
  src.buffer = buf
  src.connect(outCtx.destination)
  playAt = Math.max(outCtx.currentTime + 0.03, playAt)
  src.start(playAt)
  playAt += buf.duration
  playing.push(src)
  setState("speaking")
  src.onended = () => {
    playing = playing.filter((x) => x !== src)
    if (!playing.length && state === "speaking") setState(micStream ? "listening" : "off")
  }
}

/* ───── connection ───── */
function connect(): Promise<void> {
  if (ws && ws.readyState === 1 && !connecting) return Promise.resolve()
  if (connecting) return connecting
  setState("connecting")
  connecting = fetch("/api/voice-token", { method: "POST" })
    .then((r) => {
      if (!r.ok) throw new Error("token " + r.status)
      return r.json()
    })
    .then(
      (t: { token: string; setup: object }) =>
        new Promise<void>((ok, no) => {
          const sock = new WebSocket(WS + encodeURIComponent(t.token))
          let ready = false
          const timer = window.setTimeout(() => {
            no(new Error("timeout"))
            sock.close()
          }, 12_000)
          sock.onopen = () => sock.send(JSON.stringify({ setup: t.setup }))
          sock.onmessage = async (ev) => {
            const m = JSON.parse(typeof ev.data === "string" ? ev.data : await ev.data.text())
            if (m.setupComplete) {
              ready = true
              window.clearTimeout(timer)
              ws = sock
              touch()
              ok()
            } else if (ws === sock) receive(m)
          }
          sock.onclose = (ev) => {
            window.clearTimeout(timer)
            if (!ready) no(new Error("closed " + ev.code))
            else if (ws === sock) stopLive()
          }
        }),
    )
    .then(
      () => {
        connecting = null
      },
      (err: Error) => {
        connecting = null
        downUntil = Date.now() + 60_000
        setState("off")
        throw err
      },
    )
  return connecting
}

function receive(m: {
  toolCall?: { functionCalls?: { id: string; name: string; args: Record<string, string> }[] }
  goAway?: unknown
  serverContent?: {
    interrupted?: boolean
    inputTranscription?: { text?: string }
    outputTranscription?: { text?: string }
    modelTurn?: { parts?: { inlineData?: { data: string; mimeType: string } }[] }
    turnComplete?: boolean
  }
}) {
  touch()
  if (m.toolCall) {
    setState("thinking")
    const sock = ws
    for (const c of m.toolCall.functionCalls ?? []) {
      queue = queue
        .then(async () => {
          const out = await act(c.name, c.args)
          if (PAGE_ACTIONS.has(c.name)) on?.acted(c.name)
          if (ws === sock) send({ toolResponse: { functionResponses: [{ id: c.id, name: c.name, response: { result: out } }] } })
        })
        .catch(() => {})
    }
    return
  }
  if (m.goAway) return stopLive()
  const c = m.serverContent
  if (!c) return
  if (c.interrupted) hush()
  if (c.inputTranscription?.text) {
    if (turnOver) {
      turnOver = false
      youSaid = ""
      aiSaid = ""
    }
    youSaid += c.inputTranscription.text
    if (!aiSaid) on?.caption("You: " + youSaid)
  }
  if (c.outputTranscription?.text) {
    if (turnOver) {
      turnOver = false
      aiSaid = ""
    }
    aiSaid += c.outputTranscription.text
    on?.caption(aiSaid)
  }
  for (const p of c.modelTurn?.parts ?? []) if (p.inlineData) play(p.inlineData.data, p.inlineData.mimeType)
  if (c.turnComplete) {
    turnOver = true
    if (youSaid.trim()) on?.line("me", youSaid.trim())
    if (aiSaid.trim()) on?.line("bot", aiSaid
          .replace(/\s+([.,!?;:])/g, "$1")
          .replace(/\s+/g, " ")
          // spoken email addresses come back without symbols ("iccyouth carymasjid org")
          .replace(/\b([a-z0-9._-]+)\s+(?:at\s+)?carymasjid\s+(?:dot\s+)?org\b/gi, "$1@carymasjid.org")
          .trim())
    youSaid = ""
    aiSaid = ""
    if (!playing.length) setState(micStream ? "listening" : "off")
  }
}

/* ───── microphone ───── */
async function startMic() {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("no mic")
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  micStream = stream
  micCtx = new AC()
  const code = "class P extends AudioWorkletProcessor{process(i){const c=i[0][0];if(c)this.port.postMessage(c.slice(0));return true}}registerProcessor('icc-mic',P)"
  const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }))
  await micCtx.audioWorklet.addModule(url)
  URL.revokeObjectURL(url)
  const node = new AudioWorkletNode(micCtx, "icc-mic")
  const ratio = micCtx.sampleRate / 16000
  let pending: number[] = []
  let pos = 0
  let sum = 0
  let count = 0
  node.port.onmessage = (e) => {
    const d: Float32Array = e.data
    for (let i = 0; i < d.length; i++) {
      sum += d[i]
      count++
      pos++
      if (pos >= ratio) {
        pos -= ratio
        pending.push(Math.max(-1, Math.min(1, sum / count)) * 32767)
        sum = 0
        count = 0
      }
    }
    if (pending.length >= 1600) {
      const pcm = new Int16Array(pending)
      pending = []
      send({ realtimeInput: { audio: { data: b64(new Uint8Array(pcm.buffer)), mimeType: "audio/pcm;rate=16000" } } })
    }
  }
  micCtx.createMediaStreamSource(stream).connect(node)
  node.connect(micCtx.destination)
}
function stopMic() {
  if (!micStream) return
  micStream.getTracks().forEach((t) => t.stop())
  micStream = null
  micCtx?.close()
  micCtx = null
  send({ realtimeInput: { audioStreamEnd: true } })
}

/* ───── public API ───── */
export const liveActive = () => !!ws || !!connecting
export const liveAvailableSoon = () => Date.now() >= downUntil

/** Start a voice conversation. Rejects if the AI is not reachable (no key, offline), so callers can fall back. */
export async function startLive(events: Events) {
  on = events
  muted = false
  unlockAudio()
  if (Date.now() < downUntil) throw new Error("ai-down")
  await connect()
  if (!greeted) {
    greeted = true
    send({ realtimeInput: { text: HELLO } })
  }
  await startMic()
  setState("listening")
}

/** Typed chat: send a question to the AI (connecting first if needed) without the microphone.
 *  The answer comes back as text through events.line("bot", ...) and is never spoken.
 *  Rejects if the AI is not reachable, so the chat can fall back to the built-in answers. */
export async function sendChat(text: string, events: Events) {
  on = events
  if (!micStream) muted = true
  if (Date.now() < downUntil) throw new Error("ai-down")
  await connect()
  greeted = true // a typed question needs no spoken greeting
  hush()
  turnOver = true
  youSaid = ""
  aiSaid = ""
  setState("thinking")
  touch()
  send({ realtimeInput: { text } })
}
export const micOn = () => !!micStream

/** Send a typed message into the live conversation (if one is open). Returns false if not connected. */
export function sendLiveText(text: string) {
  if (!ws || ws.readyState !== 1) return false
  hush()
  turnOver = true
  youSaid = text
  setState("thinking")
  touch()
  send({ realtimeInput: { text } })
  return true
}

export function stopLive() {
  window.clearTimeout(idleTimer)
  stopMic()
  hush()
  const s = ws
  ws = null
  turnOver = true
  s?.close()
  setState("off")
}
