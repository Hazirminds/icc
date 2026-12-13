"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Search, X, ChevronDown } from "lucide-react"

import { EVENT_CATEGORIES, events, type EventCategory, type MasjidEvent } from "@/lib/events-data"
import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"
import { EventCard } from "./event-card"
import { useSaved } from "./save-heart"

const PREVIEW = 6

/** Every event on the source site is tagged "Cary Masjid"; that filter means events with no other group. */
function matches(e: MasjidEvent, cat: EventCategory | "all") {
  if (cat === "all") return true
  if (cat === "masjid") return e.categories.length === 1 && e.categories[0] === "masjid"
  return e.categories.includes(cat)
}

export function EventsBrowser() {
  const param = useSearchParams().get("category")
  const initialCategory: EventCategory | "all" = EVENT_CATEGORIES.some((c) => c.id === param) ? (param as EventCategory) : "all"
  const [cat, setCat] = useState<EventCategory | "all" | "saved">(initialCategory)
  const saved = useSaved()
  const [q, setQ] = useState("")
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  // Only the latest year is open at first, so older flyers load only when a visitor opens that year.
  const [yearsOpen, setYearsOpen] = useState<Record<string, boolean>>({})

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    return events.filter(
      (e) =>
        (cat === "saved" ? saved.includes(`event:${e.id}`) : matches(e, cat)) &&
        (!s || e.title.toLowerCase().includes(s) || e.excerpt.toLowerCase().includes(s))
    )
  }, [cat, q, saved])

  const { current, upcoming, byYear } = useMemo(() => {
    const current: MasjidEvent[] = []
    const upcoming: MasjidEvent[] = []
    const past: MasjidEvent[] = []
    for (const e of filtered) {
      past.push(e)
    }
    upcoming.sort((a, b) => (a.start < b.start ? -1 : 1))
    const byYear = new Map<string, MasjidEvent[]>()
    for (const e of past) {
      const y = e.start.slice(0, 4)
      byYear.set(y, [...(byYear.get(y) ?? []), e])
    }
    return { current, upcoming, byYear: [...byYear.entries()] }
  }, [filtered])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: events.length, saved: events.filter((e) => saved.includes(`event:${e.id}`)).length }
    for (const k of EVENT_CATEGORIES) c[k.id] = events.filter((e) => matches(e, k.id)).length
    return c
  }, [saved])

  return (
    <div>
      {/* Filters */}
      <div className="z-30 -mx-[clamp(16px,3.2vw,56px)] mb-8 border-b border-line/80 bg-background/90 px-[clamp(16px,3.2vw,56px)] py-3 backdrop-blur-md lg:sticky lg:top-0">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex gap-1.5 overflow-x-auto rounded-full border bg-white/95 p-1.5 shadow-[0_8px_24px_-16px_rgba(16,24,40,.35)] backdrop-blur-md [scrollbar-width:none] sm:w-fit">
            {[{ id: "all" as const, label: "All events" }, { id: "saved" as const, label: "Saved" }, ...EVENT_CATEGORIES.map((k) => (k.id === "masjid" ? { ...k, label: "Masjid & community" } : k))].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.92rem] font-semibold transition-colors",
                  cat === c.id ? "bg-primary text-white shadow-[0_6px_16px_-8px_color-mix(in_srgb,var(--primary)_70%,transparent)]" : "text-[#3d4a47] hover:bg-muted hover:text-foreground"
                )}
              >
                {c.label}
                <span className={cn("rounded-full px-1.5 text-[0.72rem]", cat === c.id ? "bg-white text-primary" : "bg-muted text-soft")}>
                  {counts[c.id] ?? 0}
                </span>
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-[320px]">
            <label htmlFor="event-search" className="sr-only">
              Search events
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-soft" />
            <input
              id="event-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search events, speakers, programs"
              className="h-11 w-full rounded-xl border border-input bg-white pr-10 pl-10 text-[0.95rem] outline-none focus:border-primary focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_14%,transparent)]"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-soft hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        {byYear.length > 1 && (
          <nav aria-label="Jump to year" className="mt-2.5 flex flex-wrap items-center gap-x-1 gap-y-1 text-[0.85rem]">
            <span className="mr-1 text-soft">Jump to</span>
            {byYear.map(([y]) => (
              <a key={y} href={`#year-${y}`} className="rounded-lg px-2 py-1 font-semibold hover:bg-muted">
                {y}
              </a>
            ))}
          </nav>
        )}
      </div>

      <p aria-live="polite" className="sr-only">
        {filtered.length} events shown
      </p>

      {filtered.length === 0 && (
        <div className="rounded-3xl border bg-card p-10 text-center">
          <p className="text-lg font-bold">{cat === "saved" && !q.trim() ? "No saved events yet." : "No events match your search."}</p>
          {cat === "saved" && !q.trim() && <p className="mt-1 text-muted-foreground">Tap the heart on any event to keep it here, on this device.</p>}
          <button type="button" onClick={() => { setQ(""); setCat("all") }} className="mt-3 font-semibold text-primary underline-offset-4 hover:underline">
            Show all events
          </button>
        </div>
      )}

      {current.length + upcoming.length > 0 && (
        <section id="now" aria-labelledby="now-title" className="mb-14 scroll-mt-40">
          <h2 id="now-title" className="mb-1 text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.03em]">
            Happening now and coming up
          </h2>
          <p className="mb-5 text-muted-foreground">Programs running this season, and the next events on the calendar.</p>
          <div className={cn("grid gap-5", current.length + upcoming.length > 1 && "sm:grid-cols-2 lg:grid-cols-3")}>
            {[...upcoming, ...current].map((e, i, all) => (
              <BlurFade key={e.id} inView delay={0.04 * i}>
                <EventCard event={e} status={upcoming.includes(e) ? "soon" : "now"} priority={i < 3} featured={all.length === 1} />
              </BlurFade>
            ))}
          </div>
        </section>
      )}

      {byYear.map(([year, list], yi) => {
        const searching = q.trim().length > 0 || cat !== "all"
        const yearOpen = searching || (yearsOpen[year] ?? yi === 0)
        const open = expanded[year] || q.trim().length > 0
        const shown = open ? list : list.slice(0, PREVIEW)
        return (
          <section key={year} id={`year-${year}`} aria-labelledby={`y-${year}`} className="mb-6 scroll-mt-40">
            <h2 id={`y-${year}`} className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold tracking-[-0.03em]">
              <button
                type="button"
                aria-expanded={yearOpen}
                aria-controls={`list-${year}`}
                onClick={() => setYearsOpen((x) => ({ ...x, [year]: !yearOpen }))}
                className="flex w-full items-center justify-between gap-3 border-b py-4 text-left"
              >
                <span>{year}</span>
                <span className="inline-flex items-center gap-2 text-[0.9rem] font-semibold tracking-normal text-muted-foreground">
                  {list.length} event{list.length === 1 ? "" : "s"}
                  <ChevronDown aria-hidden className={cn("size-5 transition-transform", yearOpen && "rotate-180")} />
                </span>
              </button>
            </h2>
            {yearOpen && (
              <div id={`list-${year}`} className="pt-6 pb-8">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {shown.map((e, i) => (
                    <BlurFade key={e.id} inView delay={Math.min(i, 5) * 0.04}>
                      <EventCard event={e} priority={yi === 0 && i < 3} />
                    </BlurFade>
                  ))}
                </div>
                {list.length > PREVIEW && !q.trim() && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setExpanded((x) => ({ ...x, [year]: !open }))}
                      className="inline-flex min-h-[46px] items-center rounded-xl border bg-white px-5 font-semibold shadow-xs transition-transform hover:-translate-y-px"
                    >
                      {open ? `Show fewer ${year} events` : `Show all ${list.length} events from ${year}`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
