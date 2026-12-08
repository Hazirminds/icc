"use client"

// ICC AI Receptionist (prototype). One conversation shared by the floating launcher and the
// main-page card. Built from: shadcn Sheet + Button + Input, Magic UI Pulsating Button and Blur Fade,
// Aceternity "Placeholders and Vanish Input" (adapted in ask-input.tsx).

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Headset, Mic, MicOff, Phone, PhoneCall, Sparkles, UserRound, Volume2, VolumeX } from "lucide-react"

import { ROUTES, SUGGESTIONS, answer, type Action } from "@/lib/receptionist-knowledge"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { PulsatingButton } from "@/components/ui/pulsating-button"
import { cn } from "@/lib/utils"
import { AskInput } from "./ask-input"
import { useSpeech } from "./use-speech"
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

function Avatar({ size = 48 }: { size?: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="relative grid shrink-0 place-items-center rounded-full bg-primary text-white"
    >
      <Sparkles className="size-[50%] [&_path:nth-child(n+2)]:stroke-[#FCD34D]" />
      <span className="absolute right-0 bottom-0.5 size-[11px] rounded-full border-2 border-white bg-[#12B76A]" />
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
  const reduce = useReducedMotion()
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" })
  }, [msgs, typing, reduce])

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

  return (
    <section
      id={variant === "card" ? "assistant" : undefined}
      aria-label="ICC Receptionist"
      className={cn("flex min-h-[380px] flex-col overflow-hidden bg-card", variant === "card" && "rounded-3xl border shadow-calm", className)}
    >
      <header className="flex items-center gap-3 border-b px-[18px] py-4">
        <Avatar />
        <div className="min-w-0 flex-1">
          <h2 className="text-[1.02rem] font-bold">ICC Receptionist</h2>
          <p className={cn("text-[0.82rem] text-soft", variant === "panel" && "sr-only")}>Answers questions and connects you to the right person</p>
        </div>
        {route === null && (
          <button
            type="button"
            onClick={() => setRoute("pick")}
            className={cn("inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border bg-white px-3 text-[0.85rem] font-semibold hover:border-primary", variant === "panel" && "mr-8")}
          >
            <Headset aria-hidden className="size-4 text-primary" /> <span className="hidden sm:inline">Talk to a person</span>
          </button>
        )}
      </header>

      {route !== null ? (
        <div className="flex-1 overflow-y-auto">
          <RouteView />
        </div>
      ) : (
        <>
          <div ref={logRef} role="log" aria-live="polite" aria-label="Conversation" className="flex min-h-[120px] flex-1 flex-col gap-2.5 overflow-y-auto px-[18px] py-4">
            <AnimatePresence initial={false}>
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "max-w-[90%] rounded-[18px] px-3.5 py-[11px] text-[0.95rem] leading-[1.45]",
                    m.from === "bot" ? "self-start rounded-bl-md border border-[#EAEFEC] bg-[#F4F6F5]" : "self-end rounded-br-md bg-primary text-white"
                  )}
                >
                  {m.from === "me" && <span className="sr-only">You: </span>}
                  {m.text}
                  {m.actions && <ActionButtons actions={m.actions} />}
                </motion.div>
              ))}
              {typing && (
                <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex gap-1 self-start rounded-[18px] rounded-bl-md bg-[#F2F4F7] p-3.5">
                  <span className="sr-only">Receptionist is typing</span>
                  {[0, 1, 2].map((i) => (
                    <i key={i} className="size-[7px] animate-bounce rounded-full bg-[#98A2B3]" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div role="group" aria-label="Suggested questions" className="flex gap-2 overflow-x-auto px-[18px] pt-0.5 pb-3 [mask-image:linear-gradient(90deg,#000_88%,transparent)] [scrollbar-width:none]">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="min-h-10 shrink-0 rounded-full border border-[#CFE6DE] bg-mint px-[13px] py-2 text-[0.86rem] font-semibold hover:bg-[#D7EDE6]">
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 px-3 pb-2">
            <div className="min-w-0 flex-1">
              <AskInput label="Ask the ICC receptionist a question" placeholders={["Ask anything about the masjid", ...SUGGESTIONS.slice(0, 5)]} onSubmit={send} inputId={variant === "card" ? "ask-input" : "ask-input-panel"} />
            </div>
            {(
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
            )}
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
          <p role="status" className="px-3.5 pb-2.5 text-center text-[0.78rem] text-soft">
            {live === "connecting"
              ? "Connecting to the AI navigator…"
              : live === "listening"
                ? "Listening. Just talk, and I can open pages for you."
                : live === "thinking"
                  ? "Working on it…"
                  : live === "speaking"
                    ? "Speaking. Talk any time to interrupt."
                    : voice.listening
                      ? "Listening… ask your question."
                      : (voice.error ?? "Type, or tap the microphone to talk. I can answer and open pages for you.")}
          </p>
        </>
      )}
    </section>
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
      <PulsatingButton
        onClick={() => setOpen(true)}
        pulseColor="#2FD3A6"
        aria-label="Ask the ICC receptionist"
        className={cn("fixed right-[18px] bottom-[18px] z-[75] h-[60px] rounded-full bg-[#0A4F42] py-0 pr-5 pl-2 font-bold text-white shadow-[0_18px_36px_-12px_rgba(11,107,88,.6)] max-[520px]:pr-2", open && "hidden")}
      >
        <span className="flex items-center gap-2.5">
          <Avatar size={46} />
          <span className="max-[520px]:hidden">Ask ICC</span>
        </span>
      </PulsatingButton>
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
