"use client"

// ICC AI Receptionist (prototype). Two ways in, side by side at the bottom right:
//  - the Noor orb: tap to talk (AI navigator with Gemini Live, or the browser's voice as a fallback);
//  - the chat button: a regular text chat that answers in text only and never speaks.
// Built from: Vercel AI Elements (Conversation, Message, Suggestion, Shimmer) and Aceternity
// "Placeholders and Vanish Input"; the Noor orb is ported from the earlier ICC voice-guide project.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Headset, MessageCircleMore, Phone, PhoneCall, UserRound, X } from "lucide-react"

import { ROUTES, SUGGESTIONS, answer, type Action } from "@/lib/receptionist-knowledge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { AskInput } from "./ask-input"
import { useSpeech } from "./use-speech"
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation"
import { Message, MessageContent } from "@/components/ai-elements/message"
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion"
import { Shimmer } from "@/components/ai-elements/shimmer"
import { NoorOrb, type OrbState } from "./noor-orb"
import { usePathname, useRouter } from "next/navigation"
import { act, info, keywordCommand, look } from "./navigator/actions"
import { micOn, startLive, stopLive, type LiveState } from "./navigator/live"

type Msg = { id: number; from: "bot" | "me"; text: string; actions?: Action[] }

type Ctx = {
  msgs: Msg[]
  typing: boolean
  ask: (q: string) => void
  open: boolean
  setOpen: (o: boolean) => void
  /** open the panel straight on "talk to a person", optionally for one topic */
  connect: (routeId?: string) => void
  route: string | null | "pick"
  setRoute: (r: string | null | "pick") => void
  /** the AI navigator (Gemini Live): state, the line being spoken, start and stop */
  live: LiveState
  caption: string
  startNavigator: () => Promise<void>
  stopNavigator: () => void
}

const ReceptionistCtx = createContext<Ctx | null>(null)
export const useReceptionist = () => {
  const c = useContext(ReceptionistCtx)
  if (!c) throw new Error("useReceptionist must be used inside ReceptionistProvider")
  return c
}

const GREETING: Msg = {
  id: 0,
  from: "bot",
  text: "Assalamu alaikum! Ask me about prayer times, events, the banquet hall or giving. I can also connect you with a person.",
}

export function ReceptionistProvider({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [msgs, setMsgs] = useState<Msg[]>([GREETING])
  const [typing, setTyping] = useState(false)
  const [open, setOpen] = useState(false)
  const [route, setRoute] = useState<string | null | "pick">(null)
  const id = useRef(1)

  const [live, setLive] = useState<LiveState>("off")
  const [caption, setCaption] = useState("")
  const router = useRouter()
  const pathname = usePathname()

  // Let the navigator's actions change pages with the Next.js router.
  useEffect(() => {
    window.iccNav = { push: (href) => router.push(href), path: () => pathname }
    ;(window as unknown as { iccNavigator: unknown }).iccNavigator = { act, look } // for testing the tool calls
  }, [router, pathname])

  // One set of handlers for the AI, whether the visitor is talking (orb) or typing (chat).
  // Typed questions go one at a time: a question sent while the AI is still answering waits its
  // turn, so every question gets its own answer. Without a voice conversation, every answer
  // belongs in the chat.
  const waiting = useRef(false) // a typed question is with the AI
  const queue = useRef<string[]>([])
  const chatTimer = useRef(0)
  const nextRef = useRef<() => void>(() => {})
  const addBot = useCallback((text: string) => setMsgs((m) => [...m, { id: id.current++, from: "bot", text }]), [])
  const events = useMemo(
    () => ({
      state: (st: LiveState) => {
        if (!micOn() && st !== "off" && waiting.current) return // typing: the chat shows "Typing…", the orb stays still
        setLive(st)
        if (st === "off") setCaption("")
      },
      caption: (text: string) => {
        if (!waiting.current) setCaption(text)
      },
      line: (who: "me" | "bot", text: string) => {
        if (who !== "bot") return
        if (waiting.current || !micOn()) {
          waiting.current = false
          window.clearTimeout(chatTimer.current)
          addBot(text)
          if (!micOn()) setLive("off")
          nextRef.current()
        } else setCaption(text)
      },
      acted: () => {
        // voice: close the chat so the visitor sees the page the AI changed; a typed question keeps
        // the chat open so the answer appears right in it
        if (!waiting.current) setOpen(false)
      },
    }),
    [addBot]
  )

  // Built-in answers, used when the AI can't be reached (no key, offline).
  const localAnswer = useCallback(async (q: string) => {
    const cmd = await keywordCommand(q) // "open events", "show the menu", "scroll down"...
    if (cmd.handled) {
      setMsgs((m) => [...m, { id: id.current++, from: "bot", text: cmd.text ?? "Done." }])
      setOpen(false)
    } else setMsgs((m) => [...m, { id: id.current++, from: "bot", ...answer(q) }])
  }, [])

  // Typed questions go to the fast text AI (/api/chat, about a second), not the voice session.
  // The conversation so far goes with each question so follow-ups make sense.
  const history = useRef<{ role: "user" | "model"; text: string }[]>([])
  const chatAI = useCallback(async (q: string) => {
    history.current.push({ role: "user", text: q })
    const r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.current, facts: info(), path: window.location.pathname }),
    })
    if (!r.ok) {
      history.current.pop()
      throw new Error("chat " + r.status)
    }
    const d = (await r.json()) as { text?: string; calls?: { name: string; args: Record<string, string> }[] }
    for (const c of d.calls ?? []) await act(c.name, c.args) // open the page or spotlight, then answer
    const text = d.text?.trim() || (d.calls?.length ? "Done. It’s open for you now." : "")
    if (!text) {
      history.current.pop()
      throw new Error("empty")
    }
    history.current.push({ role: "model", text })
    return text
  }, [])

  const send = useCallback(
    (q: string) => {
      waiting.current = true
      setTyping(true)
      window.clearTimeout(chatTimer.current)
      chatTimer.current = window.setTimeout(() => {
        if (!waiting.current) return
        waiting.current = false
        addBot("Sorry, that took too long. Please ask again, or choose “Talk to a person”.")
        nextRef.current()
      }, 15_000)
      chatAI(q).then(
        (text) => {
          if (!waiting.current) return // already timed out
          waiting.current = false
          window.clearTimeout(chatTimer.current)
          addBot(text)
          nextRef.current()
        },
        () => {
          waiting.current = false
          window.clearTimeout(chatTimer.current)
          window.setTimeout(() => localAnswer(q).then(() => nextRef.current()), reduce ? 0 : 300)
        },
      )
    },
    [chatAI, localAnswer, addBot, reduce]
  )
  useEffect(() => {
    nextRef.current = () => {
      const q = queue.current.shift()
      if (q) send(q)
      else setTyping(false)
    }
  }, [send])

  const ask = useCallback(
    (q: string) => {
      setMsgs((m) => [...m, { id: id.current++, from: "me", text: q }])
      setTyping(true)
      if (waiting.current) queue.current.push(q)
      else send(q)
    },
    [send]
  )

  const startNavigator = useCallback(() => {
    waiting.current = false
    queue.current = []
    return startLive(events)
  }, [events])
  const stopNavigator = useCallback(() => stopLive(), [])

  // Other parts of the site (and the navigator) can ask to show "talk to a person".
  useEffect(() => {
    const onConnect = (e: Event) => {
      setRoute((e as CustomEvent<string | undefined>).detail ?? "pick")
      setOpen(true)
    }
    window.addEventListener("icc:connect", onConnect)
    return () => window.removeEventListener("icc:connect", onConnect)
  }, [])

  const connect = useCallback((routeId?: string) => {
    setRoute(routeId ?? "pick")
    setOpen(true)
  }, [])

  return (
    <ReceptionistCtx.Provider value={{ msgs, typing, ask, open, setOpen, connect, route, setRoute, live, caption, startNavigator, stopNavigator }}>
      {children}
      <ReceptionistLauncher />
    </ReceptionistCtx.Provider>
  )
}

/* ------------------------------------------------------------------ */


function ActionButtons({ actions }: { actions: Action[] }) {
  const { setRoute } = useReceptionist()
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {actions.map((a, i) =>
        a.kind === "route" ? (
          <button
            key={i}
            type="button"
            onClick={() => setRoute("pick")}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.86rem] font-bold text-white"
          >
            <Headset aria-hidden className="size-4" /> Talk to a person
          </button>
        ) : a.kind === "call" ? (
          <a key={i} href={`tel:${a.tel}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[0.86rem] font-bold text-white">
            <Phone aria-hidden className="size-4" /> {a.label}
          </a>
        ) : (
          <a
            key={i}
            href={a.href}
            {...(a.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-[0.86rem] font-bold text-primary"
          >
            <span className="truncate">{a.label}</span>
            {a.href.startsWith("http") ? <ArrowUpRight aria-hidden className="size-4 shrink-0" /> : <ArrowRight aria-hidden className="size-4 shrink-0" />}
          </a>
        )
      )}
    </div>
  )
}

/** "Talk to a person": choose a topic, then call directly or ask for a call back. */
function RouteView() {
  const { route, setRoute } = useReceptionist()
  const [callback, setCallback] = useState<{ name: string; phone: string; who: string } | null>(null)
  const [done, setDone] = useState(false)
  const topic = ROUTES.find((r) => r.id === route)

  return (
    <div className="flex flex-col gap-3 px-[18px] py-4">
      <button type="button" onClick={() => (topic ? setRoute("pick") : setRoute(null))} className="inline-flex w-fit items-center gap-1.5 text-[0.88rem] font-semibold text-primary hover:underline">
        <ArrowLeft aria-hidden className="size-4" /> {topic ? "Other topics" : "Back to chat"}
      </button>

      {!topic && (
        <>
          <p className="font-bold">Who would you like to talk to?</p>
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRoute(r.id)}
              className="flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 text-left transition-colors hover:border-primary"
            >
              <span>
                <b className="block">{r.topic}</b>
                <span className="text-[0.88rem] text-muted-foreground">{r.detail}</span>
              </span>
              <ArrowRight aria-hidden className="size-5 shrink-0 text-primary" />
            </button>
          ))}
        </>
      )}

      {topic && !done && (
        <>
          <p className="font-bold">{topic.topic}</p>
          <p className="-mt-2 text-[0.9rem] text-muted-foreground">Tap to call now, or ask for a call back.</p>
          {topic.people.map((p) => (
            <div key={p.tel} className="rounded-2xl border bg-white p-3.5">
              <div className="flex items-center gap-3">
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-mint text-primary">
                  <UserRound className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block">{p.name}</b>
                  <span className="text-[0.88rem] text-muted-foreground">{p.phone}</span>
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white">
                  <PhoneCall aria-hidden className="size-4" /> Call now
                </a>
                <button
                  type="button"
                  onClick={() => setCallback({ name: "", phone: "", who: p.name })}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border bg-white font-semibold"
                >
                  Call me back
                </button>
              </div>
            </div>
          ))}
          {callback && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (callback.name.trim() && callback.phone.trim()) setDone(true)
              }}
              className="flex flex-col gap-2 rounded-2xl bg-sand p-3.5"
            >
              <p className="text-[0.92rem] font-semibold">Call back from {callback.who}</p>
              <label className="sr-only" htmlFor="cb-name">
                Your name
              </label>
              <Input id="cb-name" required placeholder="Your name" autoComplete="name" value={callback.name} onChange={(e) => setCallback({ ...callback, name: e.target.value })} className="h-11 bg-white" />
              <label className="sr-only" htmlFor="cb-phone">
                Your phone
              </label>
              <Input id="cb-phone" required type="tel" placeholder="Your phone" autoComplete="tel" value={callback.phone} onChange={(e) => setCallback({ ...callback, phone: e.target.value })} className="h-11 bg-white" />
              <button type="submit" className="min-h-11 rounded-xl bg-foreground font-semibold text-white">
                Request a call back
              </button>
            </form>
          )}
        </>
      )}

      {done && callback && (
        <div role="status" className="rounded-2xl bg-mint p-4">
          <p className="flex items-center gap-2 font-bold">
            <Check aria-hidden className="size-5 text-primary" /> Call back requested
          </p>
          <p className="mt-1 text-[0.9rem]">
            {callback.who} will call {callback.name.split(" ")[0]} at {callback.phone}. Preview only: nothing was sent yet.
          </p>
        </div>
      )}
    </div>
  )
}

/** The chat window: typed questions go to the same AI as the voice orb and get written answers only.
 *  It never speaks; voice is the orb's job.
 *  Vercel AI Elements for the conversation,
 *  Aceternity "Placeholders and Vanish Input" for the message box. */
export function ReceptionistChat({ className, onClose }: { className?: string; onClose?: () => void }) {
  const { msgs, typing, ask, route, setRoute } = useReceptionist()
  const send = (q: string) => (/^talk to a person$/i.test(q) ? setRoute("pick") : ask(q))
  const started = msgs.length > 1 || typing

  return (
    <section aria-label="ICC Receptionist chat" className={cn("flex min-h-[380px] flex-col overflow-hidden bg-[#f7f8f8]", className)}>
      <header className="relative flex items-center gap-3 overflow-hidden bg-[linear-gradient(120deg,var(--primary)_0%,var(--primary-mid)_55%,var(--primary-2)_100%)] px-4 py-3.5 text-white">
        <span aria-hidden className="pointer-events-none absolute -top-16 -right-10 size-40 rounded-full bg-white/10 blur-2xl" />
        <span aria-hidden className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-white/30">
          <MessageCircleMore className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-sans text-[1rem] leading-tight font-bold">Ask ICC</h2>
          <p className="flex items-center gap-1.5 text-[0.8rem] text-white/85">
            <span aria-hidden className="size-2 rounded-full bg-[#9ff5d9] shadow-[0_0_0_3px_rgba(159,245,217,.25)]" /> Online, answers in seconds
          </p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close chat" className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25">
            <X aria-hidden className="size-[18px]" />
          </button>
        )}
      </header>

      {route !== null ? (
        <div className="flex-1 overflow-y-auto bg-white">
          <RouteView />
        </div>
      ) : (
        <>
          <Conversation className="min-h-0 flex-1">
            <ConversationContent role="log" aria-live="polite" aria-label="Conversation" className="gap-3.5 px-4 py-4">
              {msgs.map((m) => (
                <Message key={m.id} from={m.from === "me" ? "user" : "assistant"}>
                  <MessageContent
                    className={cn(
                      "text-[0.94rem] leading-[1.5]",
                      m.from === "me" ? "rounded-2xl rounded-br-md !bg-primary px-4 py-2.5 !text-white" : "rounded-2xl rounded-bl-md border bg-white px-4 py-3 shadow-[0_1px_0_rgba(16,24,40,.04)]",
                    )}
                  >
                    {m.from === "me" && <span className="sr-only">You: </span>}
                    <p>{m.text}</p>
                    {m.actions && <ActionButtons actions={m.actions} />}
                  </MessageContent>
                </Message>
              ))}
              {typing && (
                <Message from="assistant">
                  <MessageContent className="px-1">
                    <Shimmer className="text-[0.94rem]">Typing…</Shimmer>
                  </MessageContent>
                </Message>
              )}
              {!started && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {SUGGESTIONS.slice(0, 6).map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} className="min-h-11 rounded-2xl border bg-white px-3 py-2 text-left text-[0.86rem] leading-snug font-semibold transition-colors hover:border-primary hover:bg-mint/50">
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </ConversationContent>
            <ConversationScrollButton aria-label="Scroll to the latest message" />
          </Conversation>
          {started && (
            <Suggestions className="px-4 pb-2" aria-label="Suggested questions">
              {SUGGESTIONS.map((q) => (
                <Suggestion key={q} suggestion={q} onClick={send} className="h-9 rounded-full border-[color-mix(in_srgb,var(--primary)_18%,white)] bg-mint px-3 text-[0.84rem] font-semibold text-foreground hover:bg-[color-mix(in_srgb,var(--primary)_14%,white)]" />
              ))}
            </Suggestions>
          )}
          <div className="border-t bg-white p-3">
            <AskInput label="Type a message to the ICC receptionist" placeholders={["Type your question", ...SUGGESTIONS.slice(0, 5)]} onSubmit={send} inputId="ask-input-panel" />
            <p className="pt-2 text-center text-[0.76rem] text-muted-foreground">Answers come from this website.</p>
          </div>
        </>
      )}
    </section>
  )
}

/** Bottom-right dock: the Noor voice orb (tap to talk) and a chat button (tap to type).
 *  Voice uses the AI navigator (Gemini Live) when available, otherwise the browser's own voice. */
function ReceptionistLauncher() {
  const { open, setOpen, setRoute, live, caption, startNavigator, stopNavigator } = useReceptionist()
  const voice = useSpeech()
  const [note, setNote] = useState("")
  const [speaking, setSpeaking] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)
  const noteTimer = useRef(0)

  const show = (text: string, ms = 7000) => {
    window.clearTimeout(noteTimer.current)
    setNote(text)
    if (ms) noteTimer.current = window.setTimeout(() => setNote(""), ms)
  }

  // A one-time welcome, like the old voice guide.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem("icc-welcomed")) return
        sessionStorage.setItem("icc-welcomed", "1")
      } catch {}
      show("Assalamu alaikum. Tap the orb to talk, or the chat button to type.", 6500)
    }, 3000)
    return () => window.clearTimeout(t)
  }, [])

  const closeChat = useCallback(() => {
    setOpen(false)
    setRoute(null)
  }, [setOpen, setRoute])

  // Escape closes the chat; the message box gets focus when it opens.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat()
    window.addEventListener("keydown", onKey)
    const t = window.setTimeout(() => chatRef.current?.querySelector<HTMLInputElement>("input")?.focus(), 50)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.clearTimeout(t)
    }
  }, [open, closeChat])

  // Browser-voice fallback: one tap starts a conversation that keeps going (listen, answer in a
  // female voice, listen again) until the visitor taps the orb again or stays quiet for a while.
  const conversing = useRef(false)
  const quiet = useRef(0)
  const [inConversation, setInConversation] = useState(false)

  const endConversation = (msg = "") => {
    conversing.current = false
    setInConversation(false)
    voice.stop()
    voice.hush()
    setSpeaking(false)
    show(msg, msg ? 6000 : 0)
  }

  const listenLoop = () => {
    if (!conversing.current) return
    show("Listening… just talk.", 0)
    voice.listen(
      async (q) => {
        quiet.current = 0
        show("You: " + q, 0)
        const cmd = await keywordCommand(q)
        const text = cmd.handled ? (cmd.text ?? "Done.") : answer(q).text
        if (!conversing.current) return
        show(text, 0)
        setSpeaking(true)
        voice.speak(text, () => {
          setSpeaking(false)
          listenLoop() // straight back to listening
        })
      },
      (heard, err) => {
        if (!conversing.current || heard) return
        if (err === "not-allowed" || err === "service-not-allowed") return endConversation()
        quiet.current++
        if (quiet.current >= 6) return endConversation("I'll stop listening for now. Tap me to talk again.")
        listenLoop()
      },
    )
  }

  const fallback = () => {
    if (!voice.canListen) return show("Voice isn't available in this browser. Tap the chat button to type.")
    conversing.current = true
    quiet.current = 0
    setInConversation(true)
    listenLoop()
  }

  const tapOrb = async () => {
    if (live !== "off") return stopNavigator()
    if (conversing.current) return endConversation()
    show("One moment…", 0)
    try {
      await startNavigator() // asks for the microphone once, then the conversation keeps going
      show("")
    } catch {
      fallback()
    }
  }

  const state: OrbState =
    live === "connecting" ? "connecting" : live === "thinking" ? "thinking" : live === "speaking" || speaking ? "speaking" : live === "listening" || voice.listening ? "listening" : "idle"
  const line = live !== "off" ? caption || (live === "connecting" ? "Connecting…" : "Listening. Just talk.") : voice.error ?? note
  const voiceOn = live !== "off" || inConversation

  return (
    <>
      {open && (
        <div ref={chatRef} role="dialog" aria-modal="false" aria-label="ICC Receptionist chat" className="fixed right-[18px] bottom-[104px] z-[76] h-[min(600px,calc(100svh-130px))] w-[min(400px,calc(100vw-36px))] overflow-hidden rounded-[26px] border border-black/10 bg-white shadow-[0_30px_80px_-24px_rgba(18,32,46,.55)] max-sm:inset-x-2 max-sm:top-2 max-sm:bottom-[96px] max-sm:h-auto max-sm:w-auto">
          <ReceptionistChat className="h-full" onClose={closeChat} />
        </div>
      )}

      {line && (
        <p data-navigator-ui role="status" aria-live="polite" className="fixed right-[18px] bottom-[100px] z-[74] max-w-[min(420px,calc(100vw-36px))] rounded-2xl border border-white/15 bg-[color-mix(in_srgb,var(--primary)_35%,#0b1210)]/95 px-4 py-2.5 backdrop-blur text-[0.92rem] font-semibold text-white shadow-[0_14px_40px_rgba(0,0,0,.35)]" hidden={open && live === "off"}>
          {line}
        </p>
      )}

      <div data-navigator-ui className="fixed right-[12px] bottom-[10px] z-[75] flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => (open ? closeChat() : setOpen(true))}
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Chat: type a question"}
          className="group/chat relative flex h-12 items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(120deg,var(--primary),var(--primary-mid)_60%,var(--primary-2))] px-4 font-semibold text-white shadow-[0_12px_28px_-10px_color-mix(in_srgb,var(--primary)_75%,transparent)] ring-1 ring-white/30 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_color-mix(in_srgb,var(--primary)_85%,transparent)] motion-reduce:transition-none max-sm:px-3.5"
        >
          {/* a soft sheen crosses the button on hover */}
          <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,.35)_50%,transparent_70%)] transition-transform duration-700 group-hover/chat:translate-x-full motion-reduce:hidden" />
          {open ? <X aria-hidden className="relative size-5" /> : <MessageCircleMore aria-hidden className="relative size-5" />}
          <span className="relative text-[0.95rem] max-sm:sr-only">{open ? "Close" : "Chat"}</span>
        </button>
        <button
          type="button"
          onClick={tapOrb}
          aria-pressed={voiceOn}
          aria-label={voiceOn ? "Stop talking" : "Talk to the ICC assistant"}
          className="size-[82px] rounded-full transition-transform hover:scale-105 max-sm:size-[72px]"
        >
          <NoorOrb state={state} className="block size-full drop-shadow-[0_8px_16px_rgba(0,0,0,.35)]" />
        </button>
      </div>
    </>
  )
}
