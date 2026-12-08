"use client"

// Voice for the receptionist, using the browser's built-in Web Speech API: speech recognition to
// listen, and speech synthesis (a female voice) to answer. Used when the Gemini AI navigator isn't
// available. Nothing is recorded or sent anywhere by this prototype.

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"

type Recognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
}
type RecognitionCtor = new () => Recognition

const getCtor = (): RecognitionCtor | null => {
  if (typeof window === "undefined") return null
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}
const noop = () => () => {}

// Female English voices, best first (Edge/Windows natural voices, Chrome, macOS/iOS, Android).
const FEMALE = [/aria/i, /jenny/i, /ava/i, /emma/i, /michelle/i, /sonia/i, /libby/i, /google us english/i, /samantha/i, /karen/i, /moira/i, /tessa/i, /zira/i, /susan/i, /female/i, /hazel/i, /serena/i]
const MALE = /david|mark|guy|george|ryan|daniel|alex|fred|male(?!.*female)/i
function pickVoice(): SpeechSynthesisVoice | null {
  if (!("speechSynthesis" in window)) return null
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("en"))
  for (const re of FEMALE) {
    const v = voices.find((x) => re.test(x.name) && !MALE.test(x.name))
    if (v) return v
  }
  return voices.find((v) => !MALE.test(v.name)) ?? null
}

export function useSpeech() {
  const canListen = useSyncExternalStore(noop, () => !!getCtor(), () => false)
  const canSpeak = useSyncExternalStore(noop, () => typeof window !== "undefined" && "speechSynthesis" in window, () => false)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<Recognition | null>(null)
  const voice = useRef<SpeechSynthesisVoice | null>(null)

  // Voices load asynchronously in some browsers.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return
    const load = () => (voice.current = pickVoice())
    load()
    window.speechSynthesis.addEventListener("voiceschanged", load)
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load)
  }, [])

  /** Listen for one phrase. onEnd tells the caller whether something was heard, so it can listen again. */
  const listen = useCallback((onText: (t: string) => void, onEnd?: (heard: boolean, error?: string) => void) => {
    const Ctor = getCtor()
    if (!Ctor) return
    window.speechSynthesis?.cancel()
    const r = new Ctor()
    r.lang = "en-US"
    r.interimResults = false
    r.maxAlternatives = 1
    let heard = false
    let err: string | undefined
    r.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript?.trim()
      if (t) {
        heard = true
        onText(t)
      }
    }
    r.onerror = (e) => {
      err = e.error
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setError("Microphone access was blocked. Allow it in your browser, or type your question.")
    }
    r.onend = () => {
      setListening(false)
      onEnd?.(heard, err)
    }
    rec.current = r
    setError(null)
    setListening(true)
    try {
      r.start()
    } catch {
      setListening(false)
    }
  }, [])

  const stop = useCallback(() => {
    rec.current?.abort()
    setListening(false)
  }, [])

  /** Speak in a female voice. onDone runs when she finishes (or is stopped). */
  const speak = useCallback((text: string, onDone?: () => void) => {
    if (!("speechSynthesis" in window)) return onDone?.()
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const v = voice.current ?? pickVoice()
    if (v) u.voice = v
    u.lang = v?.lang ?? "en-US"
    u.rate = 1
    u.pitch = v ? 1 : 1.25 // if no named female voice exists, lift the default voice a little
    u.onend = () => onDone?.()
    u.onerror = () => onDone?.()
    window.speechSynthesis.speak(u)
  }, [])

  const hush = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel()
  }, [])

  useEffect(() => () => rec.current?.abort(), [])

  return { canListen, canSpeak, listening, error, listen, stop, speak, hush }
}
