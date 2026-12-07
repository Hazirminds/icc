"use client"

// Home page flyers: events that are coming up or still running, then the recurring weekly programs.
// Posters are shown at their own shape with no dark overlay, so they stay bright and readable.

import Image from "next/image"
import Link from "next/link"
import { IconArrowRight, IconArrowUpRight, IconRepeat } from "@tabler/icons-react"

import { events } from "@/lib/events-data"
import { about } from "@/lib/about-data"
import { useNow } from "@/hooks/use-now"

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

type Flyer = { key: string; title: string; when: string; src: string; w: number; h: number; href?: string; external?: boolean; recurring?: boolean }

export function Flyers() {
  const now = useNow(3_600_000)
  const today = now ? iso(now) : null
  const active: Flyer[] = today
    ? events
        .filter((e) => e.image && (e.start >= today || (e.end && e.end >= today)) && !/sunday school/i.test(e.title))
        .slice(0, 6)
        .map((e) => ({ key: e.id, title: e.title, when: e.when, src: e.image!, w: 800, h: 1000, href: e.url, external: true }))
    : []
  const recurring: Flyer[] = about.programs
    .filter((p) => p.poster)
    .map((p) => ({ key: p.title, title: p.title, when: p.when, src: p.poster!, w: p.w!, h: p.h!, href: p.href, recurring: true }))
  const all = [...active, ...recurring]

  return (
    <section aria-labelledby="flyers-title" className="mx-auto max-w-[1600px] px-[clamp(16px,2.6vw,48px)] py-[clamp(48px,6vw,96px)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="flyers-title" className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
            Happening at the masjid
          </h2>
          <p className="mt-2 text-[1.05rem] text-muted-foreground">Upcoming events and the programs that run every week.</p>
        </div>
        <Link href="/events" className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-5 font-semibold hover:border-primary">
          All events <IconArrowRight aria-hidden className="size-5" />
        </Link>
      </div>
      <ul className="mt-8 columns-2 gap-4 md:columns-3 xl:columns-4 [&>li]:mb-4">
        {all.map((f, i) => {
          const body = (
            <>
              <span className="block overflow-hidden rounded-[18px] bg-muted">
                <Image src={f.src} alt={`Flyer: ${f.title}`} width={f.w} height={f.h} sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw" priority={i < 2} className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
              </span>
              <span className="mt-3 block px-1">
                <span className="flex items-start justify-between gap-2">
                  <span className="font-bold leading-snug">{f.title}</span>
                  {f.external && <IconArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[0.9rem] text-muted-foreground">
                  {f.recurring && <IconRepeat aria-hidden className="size-4 shrink-0 text-primary" stroke={1.8} />}
                  {f.when}
                </span>
              </span>
            </>
          )
          return (
            <li key={f.key} className="break-inside-avoid">
              {f.href ? (
                f.external ? (
                  <a href={f.href} target="_blank" rel="noreferrer" className="group block rounded-[20px] bg-white p-2 pb-3 shadow-[0_1px_0_rgba(16,24,40,.04)] ring-1 ring-border transition-shadow hover:shadow-calm">
                    {body}
                    <span className="sr-only"> (opens the masjid&rsquo;s event page in a new tab)</span>
                  </a>
                ) : (
                  <Link href={f.href} className="group block rounded-[20px] bg-white p-2 pb-3 ring-1 ring-border transition-shadow hover:shadow-calm">
                    {body}
                  </Link>
                )
              ) : (
                <div className="group rounded-[20px] bg-white p-2 pb-3 ring-1 ring-border">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
