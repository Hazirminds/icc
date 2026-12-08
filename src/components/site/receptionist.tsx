"use client"

// ICC AI Receptionist (prototype). One conversation shared by the floating launcher and the
// main-page card. Built from: Vercel AI Elements (Conversation, Message, Suggestion, Shimmer), the
// ElevenLabs UI Orb, shadcn Sheet, Magic UI Pulsating Button and Aceternity "Placeholders and Vanish Input".

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Headset, Mic, MicOff, Phone, PhoneCall, Sparkles, UserRound, Volume2, VolumeX } from "lucide-react"

import { ROUTES, SUGGESTIONS, answer, type Action } from "@/lib/receptionist-knowledge"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { AskInput } from "./ask-input"
import { useSpeech } from "./use-speech"
import dynamic from "next/dynamic"
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation"
import { Message, MessageContent } from "@/components/ai-elements/message"
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion"
import { Shimmer } from "@/components/ai-elements/shimmer"
import type { AgentState } from "@/components/ui/orb"

const LazyOrb = dynamic(() => import("@/components/ui/orb").then((m) => m.Orb), { ssr: false })
import { usePathname, useRouter } from "next/navigation"
import { act, keywordCommand, look } from "./navigator/actions"
import { sendLiveText, startLive, stopLive, type LiveState } from "./navigator/live"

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
  text: "Assalamu alaikum! I'm the ICC receptionist. Ask me about prayer times, events, the banquet hall, giving or anything else. If you'd rather talk to someone, I'll connect you.",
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

  const ask = useCallback(
    (q: string) => {
      setMsgs((m) => [...m, { id: id.current++, from: "me", text: q }])
      if (sendLiveText(q)) return // the AI navigator answers (and acts) by voice; its reply arrives as a line
      setTyping(true)
      window.setTimeout(
        async () => {
          const cmd = await keywordCommand(q) // "open events", "show the menu", "scroll down"...
          setTyping(false)
          if (cmd.handled) {
            setMsgs((m) => [...m, { id: id.current++, from: "bot", text: cmd.text ?? "Done." }])
            setOpen(false)
          } else setMsgs((m) => [...m, { id: id.current++, from: "bot", ...answer(q) }])
        },
        reduce ? 0 : 650
      )
    },
    [reduce]
  )

  const startNavigator = useCallback(
    () =>
      startLive({
        state: (st) => {
          setLive(st)
          if (st === "off") setCaption("")
        },
        caption: setCaption,
        line: (who, text) => {
          setMsgs((m) => [...m, { id: id.current++, from: who, text }])
          if (who === "bot") setCaption(text)
        },
        acted: () => setOpen(false), // let the visitor see the page the navigator just changed
      }),
    []
  )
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


/** The launcher's face: a small living orb (turning colours, drifting light, twinkling sparkles). CSS only. */
function LivingOrb() {
  return (
    <span aria-hidden className="living-orb relative grid size-[46px] shrink-0 place-items-center overflow-hidden rounded-full">
      <span className="living-orb-swirl absolute -inset-1 rounded-full" />
      <span className="living-orb-blob absolute size-[70%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.85),rgba(159,227,207,0)_70%)]" />
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,.55),transparent_45%)]" />
      <span className="absolute inset-0 rounded-full shadow-[inset_0_-6px_12px_rgba(0,0,0,.28),inset_0_0_0_1px_rgba(255,255,255,.25)]" />
      <Sparkles className="living-orb-spark relative size-[22px] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,.35)]" strokeWidth={2} />
      <span className="living-orb-star absolute top-[18%] right-[20%] size-1 rounded-full bg-white" />
      <span className="living-orb-star absolute bottom-[22%] left-[22%] size-[3px] rounded-full bg-[#fde68a] [animation-delay:.9s]" />
    </span>
  )
}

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

/** The conversation UI. Used in the side panel and as the main-page card. */
export function ReceptionistChat({ className, variant = "card" }: { className?: string; variant?: "card" | "panel" }) {
  const { msgs, typing, ask, route, setRoute, live, startNavigator, stopNavigator } = useReceptionist()

  const send = (q: string) => (/^talk to a person$/i.test(q) ? setRoute("pick") : ask(q))
  const voice = useSpeech()
  const [readAloud, setReadAloud] = useState(false)
  const spoken = useRef(0)

  // Read new answers aloud when the visitor turned it on, or asked by voice.
  useEffect(() => {
    const last = msgs[msgs.length - 1]
    if (!readAloud || !last || last.from !== "bot" || last.id <= spoken.current) return
    spoken.current = last.id
    voice.speak(last.text)
  }, [msgs, readAloud, voice])

  const talk = async () => {
    if (live !== "off") return stopNavigator()
    if (voice.listening) return voice.stop()
    try {
      await startNavigator() // Gemini Live: talk naturally, and it operates the site
    } catch {
      // No AI available (no key, offline): use the browser's voice and the site's own answers.
      voice.listen((t) => {
        setReadAloud(true)
        send(t)
      })
    }
  }
  const liveOn = live !== "off"

  const orbState: AgentState =
    live === "connecting" || live === "thinking" || typing ? "thinking" : live === "listening" || voice.listening ? "listening" : live === "speaking" ? "talking" : null
  const started = msgs.length > 1 || typing
  const statusText =
    live === "connecting"
      ? "Connecting to the AI navigator…"
      : live === "listening"
        ? "Listening. Just talk, and I can open pages for you."
        : live === "thinking"
          ? "Working on it…"
          : live === "speaking"
            ? "Speaking. Talk any time to interrupt."
            : voice.listening
              ? "Listening… ask your question."
              : (voice.error ?? "Type, or tap the microphone to talk.")

  return (
    <section
      id={variant === "card" ? "assistant" : undefined}
      aria-label="ICC Receptionist"
      className={cn("flex min-h-[380px] flex-col overflow-hidden bg-[#f7f8f8]", variant === "card" && "rounded-3xl border shadow-calm", className)}
    >
      {/* Header: live orb, name and status */}
      <header className="flex items-center gap-3 border-b bg-white px-[18px] py-3.5">
        <span className="size-11 shrink-0">
          <AgentOrb state={orbState} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-sans text-[1.02rem] leading-tight font-bold whitespace-nowrap">ICC Receptionist</h2>
          <p className="flex items-center gap-1.5 text-[0.8rem] text-muted-foreground">
            <span aria-hidden className={cn("size-2 rounded-full", liveOn ? "bg-[#2FD3A6]" : "bg-[#12B76A]")} />
            {liveOn ? "AI navigator on" : "Online"}
          </p>
        </div>
        {route === null && (
          <button
            type="button"
            onClick={() => setRoute("pick")}
            className={cn("inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border bg-white px-3 text-[0.85rem] font-semibold hover:border-primary", variant === "panel" && "mr-8 size-10 justify-center px-0")}
            title="Talk to a person"
          >
            <Headset aria-hidden className="size-4 text-primary" /> <span className={variant === "panel" ? "sr-only" : "hidden sm:inline"}>Talk to a person</span>
          </button>
        )}
      </header>

      {route !== null ? (
        <div className="flex-1 overflow-y-auto bg-white">
          <RouteView />
        </div>
      ) : (
        <>
          {/* Conversation (Vercel AI Elements) */}
          <Conversation className="min-h-[140px] flex-1">
            <ConversationContent role="log" aria-live="polite" aria-label="Conversation" className="gap-4 px-[18px] py-5">
              {!started ? (
                <div className="flex flex-col items-center px-2 pt-2 text-center">
                  <span className="size-[148px]">
                    <AgentOrb state={orbState} big />
                  </span>
                  <p className="mt-4 text-[1.35rem] leading-tight font-bold">Assalamu alaikum</p>
                  <p className="mt-1.5 max-w-[34ch] text-[0.95rem] text-muted-foreground">{msgs[0].text.replace(/^Assalamu alaikum! /, "")}</p>
                  <div className="mt-5 grid w-full grid-cols-2 gap-2">
                    {SUGGESTIONS.slice(0, 6).map((q) => (
                      <button key={q} type="button" onClick={() => send(q)} className="min-h-12 rounded-2xl border bg-white px-3 py-2 text-left text-[0.88rem] font-semibold leading-snug shadow-[0_1px_0_rgba(16,24,40,.04)] transition-colors hover:border-primary hover:bg-mint/50">
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {msgs.map((m) => (
                    <Message key={m.id} from={m.from === "me" ? "user" : "assistant"}>
                      <MessageContent
                        className={cn(
                          "text-[0.95rem] leading-[1.5]",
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
                        <Shimmer className="text-[0.95rem]">Thinking…</Shimmer>
                      </MessageContent>
                    </Message>
                  )}
                </>
              )}
            </ConversationContent>
            <ConversationScrollButton aria-label="Scroll to the latest message" />
          </Conversation>

          {started && (
            <Suggestions className="px-[18px] pb-2.5" aria-label="Suggested questions">
              {SUGGESTIONS.map((q) => (
                <Suggestion key={q} suggestion={q} onClick={send} className="h-10 rounded-full border-[#CFE6DE] bg-mint px-3.5 text-[0.86rem] font-semibold text-foreground hover:bg-[#D7EDE6]" />
              ))}
            </Suggestions>
          )}

          {/* Composer: type, talk, read aloud */}
          <div className="border-t bg-white px-3 pt-3 pb-2">
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <AskInput label="Ask the ICC receptionist a question" placeholders={["Ask anything about the masjid", ...SUGGESTIONS.slice(0, 5)]} onSubmit={send} inputId={variant === "card" ? "ask-input" : "ask-input-panel"} />
              </div>
              <button
                type="button"
                onClick={talk}
                aria-pressed={voice.listening || liveOn}
                aria-label={voice.listening || liveOn ? "Stop talking" : "Talk to the AI navigator"}
                className={cn("relative grid size-[52px] shrink-0 place-items-center rounded-2xl border bg-white text-primary transition-colors hover:border-primary", (voice.listening || liveOn) && "border-primary bg-primary text-white")}
              >
                {(voice.listening || live === "listening") && <span aria-hidden className="absolute inset-0 animate-ping rounded-2xl bg-primary/30 motion-reduce:animate-none" />}
                {voice.listening || liveOn ? <MicOff aria-hidden className="relative size-5" /> : <Mic aria-hidden className="relative size-5" />}
              </button>
              {voice.canSpeak && (
                <button
                  type="button"
                  aria-pressed={readAloud}
                  aria-label="Read answers aloud"
                  title="Read answers aloud"
                  onClick={() => {
                    if (readAloud) voice.hush()
                    else spoken.current = msgs[msgs.length - 1]?.id ?? 0
                    setReadAloud(!readAloud)
                  }}
                  className={cn("grid size-[52px] shrink-0 place-items-center rounded-2xl border bg-white hover:border-primary", readAloud && "border-primary bg-mint text-primary")}
                >
                  {readAloud ? <Volume2 aria-hidden className="size-[18px]" /> : <VolumeX aria-hidden className="size-[18px]" />}
                </button>
              )}
            </div>
            <p role="status" className="px-1 pt-2 text-center text-[0.78rem] text-muted-foreground">
              {statusText}
            </p>
          </div>
        </>
      )}
    </section>
  )
}

/** The receptionist's face: the ElevenLabs UI Orb (three.js), loaded only when the panel opens.
 *  A still gradient circle stands in while it loads, and for visitors who prefer reduced motion. */
function AgentOrb({ state, big }: { state: AgentState; big?: boolean }) {
  const reduce = useReducedMotion()
  const still = <span aria-hidden className="block size-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#b8f0de,#2fd3a6_45%,#0b6b58)] shadow-[inset_0_-6px_14px_rgba(0,0,0,.18)]" />
  if (reduce) return still
  return (
    <span aria-hidden className={cn("relative block size-full overflow-hidden rounded-full", big && "shadow-[0_24px_60px_-24px_rgba(11,107,88,.55)]")}>
      <span className="absolute inset-0">{still}</span>
      <span className="absolute inset-0">
        <LazyOrb colors={["#9fe3cf", "#0b6b58"]} agentState={state} />
      </span>
    </span>
  )
}

/** Floating "Ask ICC" button (Magic UI Pulsating Button) that opens the receptionist in a shadcn Sheet. */
function ReceptionistLauncher() {
  const { open, setOpen, setRoute, live, caption, stopNavigator } = useReceptionist()
  return (
    <>
      {live !== "off" && !open && (
        <div data-navigator-ui role="status" aria-live="polite" className="fixed right-[18px] bottom-[90px] z-[75] flex max-w-[min(420px,calc(100vw-36px))] items-center gap-3 rounded-2xl bg-[#0A4F42] py-2.5 pr-2.5 pl-4 text-[0.92rem] text-white shadow-[0_18px_36px_-12px_rgba(11,107,88,.6)]">
          <span className="relative flex size-2.5 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2FD3A6] opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#2FD3A6]" />
          </span>
          <span className="line-clamp-2 flex-1">{caption || (live === "connecting" ? "Connecting…" : "Listening…")}</span>
          <button type="button" onClick={stopNavigator} className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-[0.85rem] font-semibold hover:bg-white/25">
            Stop
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask the ICC receptionist"
        className={cn(
          "group fixed right-[18px] bottom-[18px] z-[75] flex h-[62px] items-center gap-3 rounded-full bg-[#06201a] py-0 pr-6 pl-2 font-bold text-white shadow-[0_18px_40px_-12px_rgba(11,107,88,.75)] ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 max-[520px]:pr-2",
          open && "hidden",
        )}
      >
        <span aria-hidden className="explore-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#2fd3a6]/60" />
        <LivingOrb />
        <span className="max-[520px]:sr-only">Ask ICC</span>
      </button>
      <Sheet
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (!o) setRoute(null)
        }}
      >
        <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-[440px]">
          <SheetTitle className="sr-only">ICC Receptionist</SheetTitle>
          <SheetDescription className="sr-only">Ask a question or talk to a person</SheetDescription>
          <ReceptionistChat variant="panel" className="h-full" />
        </SheetContent>
      </Sheet>
    </>
  )
}
