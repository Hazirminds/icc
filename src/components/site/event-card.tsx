import Image from "next/image"
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react"

import { EVENT_CATEGORIES, type MasjidEvent } from "@/lib/events-data"
import { cn } from "@/lib/utils"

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

export function EventCard({ event, status, priority, featured }: { event: MasjidEvent; status?: "now" | "soon"; priority?: boolean; featured?: boolean }) {
  const s = parts(event.start)
  const time = timeLabel(event)
  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-[22px] border bg-card shadow-calm transition-transform duration-300 hover:-translate-y-1", featured && "md:grid md:grid-cols-[1.25fr_1fr]")}>
      <div className={cn("relative aspect-[4/3] overflow-hidden bg-muted", featured && "md:aspect-auto md:min-h-[320px]")}>
        {event.image && (
          <>
            {/* blurred fill behind the full poster, so flyer text is never cropped */}
            <Image src={event.image} alt="" fill aria-hidden sizes="200px" className="scale-110 object-cover opacity-70 blur-xl" />
            <Image
              src={event.image}
              alt={`Poster: ${event.title}`}
              fill
              priority={priority}
              sizes={featured ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </>
        )}
        <span aria-hidden className="absolute top-3 left-3 flex flex-col items-center rounded-2xl bg-white/95 px-3 py-1.5 leading-none shadow-md backdrop-blur">
          <span className="text-[1.35rem] font-extrabold tracking-[-0.03em]">{String(s.d).padStart(2, "0")}</span>
          <span className="mt-0.5 text-[0.7rem] font-bold tracking-[0.08em] text-primary uppercase">{MON[s.m - 1]}</span>
        </span>
        {status && (
          <span className="absolute top-3 right-3 rounded-full bg-primary px-2.5 py-1 text-[0.75rem] font-bold text-white shadow-md">
            {status === "now" ? "Happening now" : "Coming up"}
          </span>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-[18px]", featured && "md:justify-center md:p-8")}>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {event.categories
            .filter((c) => c !== "masjid" || event.categories.length === 1)
            .map((c) => (
              <span key={c} className={cn("rounded-full px-2 py-0.5 text-[0.72rem] font-bold", CAT_STYLE[c])}>
                {EVENT_CATEGORIES.find((x) => x.id === c)?.label}
              </span>
            ))}
        </div>
        <h3 className={cn("text-[1.08rem] leading-snug font-bold tracking-[-0.015em]", featured && "md:text-[1.6rem]")}>
          <a href={event.url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {event.title}
            <span className="sr-only"> (opens the event page on carymasjid.org in a new tab)</span>
          </a>
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.85rem] text-muted-foreground">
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
        {event.excerpt && <p className={cn("mt-2.5 line-clamp-3 text-[0.9rem] leading-relaxed text-muted-foreground", featured && "md:line-clamp-5 md:text-[1rem]")}>{event.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-3.5 text-[0.85rem] font-bold text-primary">
          Details <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] ring-primary/0 transition group-has-[a:focus-visible]:ring-3 group-has-[a:focus-visible]:ring-primary" />
    </article>
  )
}
