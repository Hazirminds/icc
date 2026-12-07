"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { events } from "@/lib/events-data"
import { useNow } from "@/hooks/use-now"
import { BlurFade } from "@/components/ui/blur-fade"
import { EventCard } from "./event-card"

/** Main-page strip: what's on now, then the latest events. */
export function EventsStrip() {
  const now = useNow(60_000)
  const today = now
    ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`
    : null
  const current = today ? events.filter((e) => e.start > today || (e.end && e.end >= today)) : []
  const latest = events.filter((e) => !current.includes(e)).slice(0, 4 - Math.min(current.length, 2))
  const list = [...current.slice(0, 2), ...latest].slice(0, 4)

  return (
    <section id="programs" aria-labelledby="events-title" className="mx-auto max-w-[1800px] scroll-mt-6 px-[clamp(16px,3.2vw,56px)] py-[clamp(32px,4vw,56px)]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.88rem] font-semibold text-muted-foreground">On the calendar</p>
          <h2 id="events-title" className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.03em]">
            Events at the masjid
          </h2>
        </div>
        <Link
          href="/events"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border bg-white px-4 text-[0.94rem] font-semibold shadow-xs transition-transform hover:-translate-y-px"
        >
          All {events.length} events <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {list.map((e, i) => (
          <BlurFade key={e.id} inView delay={0.05 * i}>
            <EventCard event={e} status={current.includes(e) ? (today && e.start > today ? "soon" : "now") : undefined} />
          </BlurFade>
        ))}
      </div>
    </section>
  )
}
