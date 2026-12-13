"use client"

// Event card with the Aceternity UI "Expandable Card On Click" behaviour: the card grows into a
// detail view (full poster, description, links) and shrinks back. ICC changes: keyboard and Escape
// support, focus moves into the open card, next/image with the uncropped poster.

import { useEffect, useId, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, CalendarDays, Clock, X } from "lucide-react"

import { EVENT_CATEGORIES, type MasjidEvent } from "@/lib/events-data"
import { cn } from "@/lib/utils"
import { SaveHeart } from "./save-heart"

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return { y, m, d }
}

export function dateLabel(e: MasjidEvent) {
  const s = parts(e.start)
  const fmt = (p: { y: number; m: number; d: number }, withYear: boolean) => `${MON[p.m - 1]} ${p.d}${withYear ? `, ${p.y}` : ""}`
  if (!e.end || e.end === e.start) return fmt(s, true)
  const en = parts(e.end)
  return s.y === en.y ? `${fmt(s, false)} – ${fmt(en, true)}` : `${fmt(s, true)} – ${fmt(en, true)}`
}

/** For multi-day events the site repeats the time on both ends; show the start time only. */
export function timeLabel(e: MasjidEvent) {
  if (!e.time) return null
  return e.end && e.end !== e.start ? e.time.split(" – ")[0] : e.time
}

const CAT_STYLE: Record<string, string> = {
  masjid: "bg-mint text-primary",
  iqra: "bg-[#EEE9FB] text-[#5B21B6]",
  youth: "bg-[#FCE7F0] text-[#9D174D]",
  brothers: "bg-[#E6EEFB] text-[#1E40AF]",
  sisters: "bg-[#FBEDE4] text-[#9A3412]",
}

function Chips({ event }: { event: MasjidEvent }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {event.categories
        .filter((c) => c !== "masjid" || event.categories.length === 1)
        .map((c) => (
          <span key={c} className={cn("rounded-full px-2 py-0.5 text-[0.72rem] font-bold", CAT_STYLE[c])}>
            {EVENT_CATEGORIES.find((x) => x.id === c)?.label}
          </span>
        ))}
    </div>
  )
}

function Meta({ event }: { event: MasjidEvent }) {
  const time = timeLabel(event)
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.85rem] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays aria-hidden className="size-4 text-primary" />
        {dateLabel(event)}
      </span>
      {time && (
        <span className="inline-flex items-center gap-1.5">
          <Clock aria-hidden className="size-4 text-primary" />
          {time}
        </span>
      )}
    </p>
  )
}

function Poster({ event, sizes, priority }: { event: MasjidEvent; sizes: string; priority?: boolean }) {
  if (!event.image) return null
  return (
    <>
      <Image src={event.image} alt="" fill aria-hidden sizes="200px" className="scale-110 object-cover opacity-70 blur-xl" />
      <Image src={event.image} alt={`Poster: ${event.title}`} fill priority={priority} sizes={sizes} className="object-contain" />
    </>
  )
}

export function EventCard({ event, status, priority, featured, variant = "grid" }: { event: MasjidEvent; status?: "now" | "soon"; priority?: boolean; featured?: boolean; variant?: "grid" | "tall" }) {
  const [open, setOpen] = useState(false)
  const uid = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const s = parts(event.start)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const close = () => {
    setOpen(false)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }

  return (
    <>
      {variant === "tall" ? (
        <motion.article layoutId={`card-${uid}`} className="group relative h-[26rem] w-64 shrink-0 overflow-hidden rounded-3xl bg-night shadow-calm md:h-[32rem] md:w-80">
          <motion.div layoutId={`image-${uid}`} className="absolute inset-0">
            {event.image && <Image src={event.image} alt="" fill sizes="320px" priority={priority} className="object-cover transition-transform duration-500 group-hover:scale-105" />}
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent via-45% to-transparent" />
          <div className="relative flex h-full flex-col p-6 text-white">
            <p className="text-[0.85rem] font-semibold opacity-90">{dateLabel(event)}{status ? `, ${status === "now" ? "happening now" : "coming up"}` : ""}</p>
            <motion.h3 layoutId={`title-${uid}`} className="mt-1.5 text-[1.35rem] leading-tight font-extrabold tracking-[-0.02em] [text-wrap:balance] md:text-[1.6rem]">
              <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                {event.title}
              </button>
            </motion.h3>
            <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[0.85rem] font-bold text-primary">Open details</span>
          </div>
          <span aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl transition group-has-[button:focus-visible]:ring-3 group-has-[button:focus-visible]:ring-primary" />
        </motion.article>
      ) : (
      <motion.article
        layoutId={`card-${uid}`}
        className={cn("group relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-card shadow-calm transition-shadow hover:shadow-lg", featured && "md:grid md:grid-cols-[1.25fr_1fr]")}
      >
        <motion.div layoutId={`image-${uid}`} className={cn("relative aspect-[4/3] overflow-hidden bg-muted", featured && "md:aspect-auto md:min-h-[320px]")}>
          <Poster event={event} priority={priority} sizes={featured ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"} />
          <span aria-hidden className="absolute top-3 left-3 flex flex-col items-center rounded-2xl bg-white/95 px-3 py-1.5 leading-none shadow-md backdrop-blur">
            <span className="text-[1.35rem] font-extrabold tracking-[-0.03em]">{String(s.d).padStart(2, "0")}</span>
            <span className="mt-0.5 text-[0.7rem] font-bold tracking-[0.08em] text-primary uppercase">{MON[s.m - 1]}</span>
          </span>
          <SaveHeart id={`event:${event.id}`} title={event.title} className="absolute right-3 bottom-3" />
          {status && (
            <span className="absolute top-3 right-3 rounded-full bg-primary px-2.5 py-1 text-[0.75rem] font-bold text-white shadow-md">
              {status === "now" ? "Happening now" : "Coming up"}
            </span>
          )}
        </motion.div>
        <div className={cn("flex flex-1 flex-col gap-2 p-[18px]", featured && "md:justify-center md:p-8")}>
          <Chips event={event} />
          <motion.h3 layoutId={`title-${uid}`} className={cn("text-[1.08rem] leading-snug font-bold tracking-[-0.015em]", featured && "md:text-[1.6rem]")}>
            <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {event.title}
            </button>
          </motion.h3>
          <Meta event={event} />
          {event.excerpt && <p className={cn("line-clamp-3 text-[0.9rem] leading-relaxed text-muted-foreground", featured && "md:line-clamp-5 md:text-[1rem]")}>{event.excerpt}</p>}
          <span className="mt-auto pt-1.5 text-[0.85rem] font-bold text-primary">Open details</span>
        </div>
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] transition group-has-[button:focus-visible]:ring-3 group-has-[button:focus-visible]:ring-primary" />
      </motion.article>
      )}

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[95] grid place-items-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby={`t-${uid}`}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={close} />
            <motion.div layoutId={`card-${uid}`} className="relative flex max-h-[92vh] w-full max-w-[720px] flex-col overflow-hidden rounded-[26px] bg-white shadow-2xl">
              <motion.div layoutId={`image-${uid}`} className="relative h-[min(52vh,440px)] shrink-0 overflow-hidden bg-muted">
                <Poster event={event} sizes="720px" />
              </motion.div>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-white/90 shadow-md">
                <X className="size-5" />
              </button>
              <div className="flex flex-col gap-2.5 overflow-y-auto p-6">
                <Chips event={event} />
                <motion.h3 layoutId={`title-${uid}`} id={`t-${uid}`} className="text-[1.45rem] leading-tight font-extrabold tracking-[-0.025em]">
                  {event.title}
                </motion.h3>
                <Meta event={event} />
                {event.excerpt && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[0.98rem] leading-relaxed text-muted-foreground">
                    {event.excerpt}
                  </motion.p>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  <a href={event.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-white">
                    Full details on carymasjid.org <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
