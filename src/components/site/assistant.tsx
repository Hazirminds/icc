"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight, Sparkles } from "lucide-react"

import { jummah, prayers, site } from "@/lib/site-data"
import { format12h } from "@/lib/prayer-time"
import { AskInput } from "./ask-input"
import { cn } from "@/lib/utils"

type Msg = { id: number; from: "bot" | "me"; text: string; link?: { label: string; href: string } }

const SUGGESTIONS = [
  "When is Jumuʼah?",
  "How do I pay zakat?",
  "Sunday school registration",
  "Where is the masjid?",
  "Youth programs",
  "Book the banquet hall",
]

// Prototype answers, built only from facts on this page. Live answers come in a later phase.
function answer(q: string): Omit<Msg, "id" | "from"> {
  const s = q.toLowerCase()
  const prayer = prayers.find((p) => s.includes(p.key) || s.includes(p.name.toLowerCase()))
  if (/jum|friday|khutbah/.test(s))
    return {
      text: `Jumuʼah is held every Friday in three shifts: ${jummah
        .map((j) => `${format12h(j.prayer)} (lecture ${format12h(j.lecture)})`)
        .join(", ")}.`,
      link: { label: "Prayer times", href: "#prayer-times" },
    }
  if (prayer)
    return {
      text: `Today's ${prayer.name}: adhan ${format12h(prayer.adhan)}, iqamah ${format12h(prayer.iqamah)}. These are sample times for now.`,
      link: { label: "Full timetable", href: "#prayer-times" },
    }
  if (/zakat|donat|sadaq|give|giving|pay/.test(s))
    return {
      text: "You can give zakat or sadaqah on the Donate page. Payments are only ever made by you, on the masjid's secure giving page.",
      link: { label: "Donate", href: "#donate" },
    }
  if (/sunday|school|iqra|register|enrol|class/.test(s))
    return {
      text: "IQRA Sunday School meets every Sunday at 10:00 AM, from September 13 through June 6, 2027. Registration details are on the Iqra Academy page.",
      link: { label: "Iqra Academy", href: "#iqra-academy" },
    }
  if (/where|address|direction|park|location|find|get to|get there|map/.test(s))
    return {
      text: `The masjid is at ${site.address}. You can call the office at ${site.phone}.`,
      link: { label: "Get directions", href: site.mapHref },
    }
  if (/youth|teen|kids|sport/.test(s))
    return { text: "Youth activities, sports and mentoring are listed on the Youth page.", link: { label: "Youth", href: "#youth" } }
  if (/banquet|hall|manor|wedding|book/.test(s))
    return {
      text: "Le Crystal Manor is the masjid's banquet hall. Booking details are on its page.",
      link: { label: "Le Crystal Manor", href: "#le-crystal-manor" },
    }
  return {
    text: `I can't answer that yet in this preview. Try one of the suggestions, or call the office at ${site.phone}.`,
    link: { label: "Contact us", href: "#contact" },
  }
}

export function Assistant({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 0,
      from: "bot",
      text: "Assalamu alaikum! I'm the ICC assistant. I can find prayer times, classes, giving and more, or answer your questions. What are you looking for?",
    },
  ])
  const [typing, setTyping] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" })
  }, [msgs, typing, reduce])

  const ask = (q: string) => {
    setMsgs((m) => [...m, { id: nextId.current++, from: "me", text: q }])
    setTyping(true)
    window.setTimeout(
      () => {
        setTyping(false)
        setMsgs((m) => [...m, { id: nextId.current++, from: "bot", ...answer(q) }])
      },
      reduce ? 0 : 650
    )
  }

  return (
    <section
      id="assistant"
      aria-labelledby="assistant-title"
      className={cn("flex min-h-[380px] flex-col overflow-hidden rounded-3xl border bg-card shadow-calm", className)}
    >
      <header className="flex items-center gap-3 border-b px-[18px] py-4">
        <span
          aria-hidden
          className="relative grid size-12 shrink-0 place-items-center rounded-full bg-[radial-gradient(120%_120%_at_25%_15%,#2FD3A6_0%,#0E8C70_45%,#06493B_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_6px_16px_-6px_rgba(6,73,59,.7)]"
        >
          <Sparkles className="size-6 [&_path:nth-child(n+2)]:stroke-[#FCD34D]" />
          <span className="absolute right-0 bottom-0.5 size-[11px] rounded-full border-2 border-white bg-[#12B76A]" />
        </span>
        <div>
          <h2 id="assistant-title" className="text-[1.02rem] font-bold">
            ICC Assistant
          </h2>
          <p className="text-[0.82rem] text-soft">Ask anything or search the site</p>
        </div>
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className="flex min-h-[120px] flex-1 flex-col gap-2.5 overflow-y-auto px-[18px] py-4"
      >
        <AnimatePresence initial={false}>
          {msgs.map((m) => (
            <motion.div
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "max-w-[88%] rounded-[18px] px-3.5 py-[11px] text-[0.95rem] leading-[1.45]",
                m.from === "bot"
                  ? "self-start rounded-bl-md border border-[#EAEFEC] bg-[#F4F6F5]"
                  : "self-end rounded-br-md bg-primary text-white"
              )}
            >
              {m.from === "me" && <span className="sr-only">You: </span>}
              {m.text}
              {m.link && (
                <a
                  href={m.link.href}
                  {...(m.link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="mt-2 flex w-fit items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 text-[0.92em] font-bold text-primary no-underline"
                >
                  {m.link.label} <ArrowRight aria-hidden className="size-4" />
                </a>
              )}
            </motion.div>
          ))}
          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex gap-1 self-start rounded-[18px] rounded-bl-md bg-[#F2F4F7] p-3.5"
            >
              <span className="sr-only">Assistant is typing</span>
              {[0, 1, 2].map((i) => (
                <i
                  key={i}
                  className="size-[7px] animate-bounce rounded-full bg-[#98A2B3]"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div
        className="flex gap-2 overflow-x-auto px-[18px] pt-0.5 pb-3 [mask-image:linear-gradient(90deg,#000_88%,transparent)] [scrollbar-width:none]"
        aria-label="Suggested questions"
        role="group"
      >
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ask(s)}
            className="min-h-10 shrink-0 rounded-full border border-[#CFE6DE] bg-mint px-[13px] py-2 text-[0.86rem] font-semibold transition-colors hover:bg-[#D7EDE6]"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="px-3 pb-2">
        <AskInput label="Ask the ICC assistant a question" placeholders={["Type your question or search", ...SUGGESTIONS]} onSubmit={ask} />
      </div>
      <p className="px-3.5 pb-2.5 text-center text-[0.75rem] text-soft">
        Prototype: answers are samples. Voice and live answers come in a later phase.
      </p>
    </section>
  )
}
