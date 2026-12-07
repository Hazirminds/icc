"use client"

// Main-page events, adapted from Aceternity UI "Apple Cards Carousel": tall poster cards in a
// horizontal scroller with arrow buttons; each opens the expandable event card.

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { events } from "@/lib/events-data"
import { useNow } from "@/hooks/use-now"
import { EventCard } from "./event-card"

export function EventsStrip() {
  const now = useNow(60_000)
  const today = now ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}` : null
  const current = today ? events.filter((e) => e.start > today || (e.end && e.end >= today)) : []
  const list = [...current, ...events.filter((e) => !current.includes(e))].slice(0, 10)

  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: true })
  const check = () => {
    const el = ref.current
    if (el) setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft < el.scrollWidth - el.clientWidth - 4 })
  }
  useEffect(check, [])
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * Math.min(ref.current.clientWidth * 0.8, 680), behavior: "smooth" })

  const arrow = "grid size-11 place-items-center rounded-full border bg-white shadow-xs transition-opacity disabled:opacity-40"

  return (
    <section id="programs" aria-labelledby="events-title" className="scroll-mt-24 py-[clamp(32px,4vw,56px)]">
      <div className="mx-auto mb-2 flex max-w-[1800px] flex-wrap items-end justify-between gap-3 px-[clamp(16px,3.2vw,56px)]">
        <div>
          <p className="text-[0.88rem] font-semibold text-muted-foreground">On the calendar</p>
          <h2 id="events-title" className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.03em]">
            Events at the masjid
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={arrow} onClick={() => scroll(-1)} disabled={!edges.left} aria-label="Scroll events left">
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" className={arrow} onClick={() => scroll(1)} disabled={!edges.right} aria-label="Scroll events right">
            <ArrowRight className="size-5" />
          </button>
          <Link href="/events" className="ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-xl border bg-white px-4 text-[0.94rem] font-semibold shadow-xs">
            All {events.length} events <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
      <div ref={ref} onScroll={check} className="flex snap-x gap-4 overflow-x-auto scroll-smooth px-[clamp(16px,3.2vw,56px)] py-6 [scrollbar-width:none]">
        {list.map((e, i) => (
          <div key={e.id} className="snap-start">
            <EventCard event={e} variant="tall" priority={i < 2} status={current.includes(e) ? (today && e.start > today ? "soon" : "now") : undefined} />
          </div>
        ))}
      </div>
    </section>
  )
}
