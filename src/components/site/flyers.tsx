"use client"

// Home page flyers, matching what carymasjid.org features on its home page:
// "Weekly programs" = its 12 Key Programs, in the same order; "Events" = anything running now or coming up,
// the Iqra Academy job opening, and the latest events. Posters show at their own shape, with no dark overlay.

import Image from "next/image"
import Link from "next/link"
import { IconArrowRight, IconArrowUpRight, IconCalendarEvent, IconRepeat } from "@tabler/icons-react"

import { events } from "@/lib/events-data"
import { about } from "@/lib/about-data"
import { useNow } from "@/hooks/use-now"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

// The Key Programs on the masjid's home page, in its order.
const WEEKLY = [
  "The 40 Hadith of Imam Nawawi",
  "The Hanafi Majlis",
  "Suhbah Saturdays",
  "Revert Program",
  "Sacred Circle",
  "Fiqh with Imam Sami",
  "Iqra Sunday School",
  "Free sewing lessons by Sr. Abida",
  "The Power of Collective Du'a",
  "Shama'il with Imam Sami",
  "Sister's Dars Halaqah",
  "Surah Yasin Halaqah",
]
// Events the masjid's home page features (Upcoming Events and IQRA Academy).
const FEATURED_IDS = ["7072", "7067", "7057", "7053"]
const HIRING_ID = "6659"

type Flyer = { key: string; title: string; when: string; text?: string; src?: string; w?: number; h?: number; href?: string; external?: boolean; recurring?: boolean; tag?: string }

function FlyerCard({ f, priority }: { f: Flyer; priority?: boolean }) {
  const body = (
    <>
      {f.src ? (
        <span className="block overflow-hidden rounded-[18px] bg-muted">
          <Image src={f.src} alt={`Flyer: ${f.title}`} width={f.w ?? 800} height={f.h ?? 1000} sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw" priority={priority} className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
        </span>
      ) : (
        <span className="flex aspect-[4/3] flex-col justify-end rounded-[18px] bg-mint p-5">
          <IconRepeat aria-hidden className="mb-auto size-7 text-primary" stroke={1.6} />
          <span className="text-[1rem] leading-snug text-foreground/80">{f.text ?? f.when}</span>
        </span>
      )}
      <span className="mt-3 block px-1">
        {f.tag && <span className="mb-1 inline-block rounded-full bg-primary px-2.5 py-0.5 text-[0.78rem] font-semibold text-white">{f.tag}</span>}
        <span className="flex items-start justify-between gap-2">
          <span className="leading-snug font-bold">{f.title}</span>
          {f.external && <IconArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[0.9rem] text-muted-foreground">
          {f.recurring ? <IconRepeat aria-hidden className="size-4 shrink-0 text-primary" stroke={1.8} /> : <IconCalendarEvent aria-hidden className="size-4 shrink-0 text-primary" stroke={1.8} />}
          {f.when}
        </span>
      </span>
    </>
  )
  const cls = "group block rounded-[20px] bg-white p-2 pb-3 ring-1 ring-border transition-shadow hover:shadow-calm"
  if (!f.href) return <div className={cls}>{body}</div>
  if (f.external)
    return (
      <a href={f.href} target="_blank" rel="noreferrer" className={cls}>
        {body}
        <span className="sr-only"> (opens the masjid&rsquo;s event page in a new tab)</span>
      </a>
    )
  return (
    <Link href={f.href} className={cls}>
      {body}
    </Link>
  )
}

function Wall({ items, label }: { items: Flyer[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-6 columns-2 gap-4 md:columns-3 xl:columns-4 [&>li]:mb-4">
      {items.map((f, i) => (
        <li key={f.key} className="break-inside-avoid">
          <FlyerCard f={f} priority={i < 2} />
        </li>
      ))}
    </ul>
  )
}

export function Flyers() {
  const now = useNow(3_600_000)
  const today = now ? iso(now) : null

  const weekly: Flyer[] = WEEKLY.map((t) => about.programs.find((p) => p.title === t))
    .filter((p): p is (typeof about.programs)[number] => !!p)
    .map((p) => ({ key: p.title, title: p.title, when: p.when, text: p.text, src: p.poster, w: p.w, h: p.h, href: p.href, recurring: true }))

  const toFlyer = (id: string, tag?: string, href?: string): Flyer | null => {
    const e = events.find((x) => x.id === id)
    if (!e || !e.image) return null
    return { key: e.id, title: e.title, when: e.when, src: e.image, href: href ?? e.url, external: !href, tag }
  }
  const upcoming = today
    ? events.filter((e) => e.image && (e.start >= today || (e.end && e.end >= today)) && !/sunday school/i.test(e.title)).map((e) => toFlyer(e.id, "Coming up"))
    : []
  const hiring = toFlyer(HIRING_ID, "Now hiring", "/iqra-academy/full-time-school#careers")
  const featured = FEATURED_IDS.filter((id) => !upcoming.some((u) => u?.key === id)).map((id) => toFlyer(id))
  const eventItems = [...upcoming, hiring, ...featured].filter((f): f is Flyer => !!f)

  return (
    <section aria-labelledby="flyers-title" className="mx-auto max-w-[1600px] px-[clamp(16px,2.6vw,48px)] py-[clamp(48px,6vw,96px)]">
      <Tabs defaultValue="weekly">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="flyers-title" className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
              Happening at the masjid
            </h2>
            <p className="mt-2 text-[1.05rem] text-muted-foreground">Programs that run every week, and the latest events.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <TabsList className="h-auto rounded-full bg-muted p-1">
              <TabsTrigger value="weekly" className="h-11 rounded-full px-5 text-[0.98rem] font-semibold text-[#3d4a47] data-active:bg-white data-active:text-primary data-active:shadow-sm">
                Weekly programs
              </TabsTrigger>
              <TabsTrigger value="events" className="h-11 rounded-full px-5 text-[0.98rem] font-semibold text-[#3d4a47] data-active:bg-white data-active:text-primary data-active:shadow-sm">
                Events
              </TabsTrigger>
            </TabsList>
            <Link href="/events" className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-5 font-semibold hover:border-primary">
              All events <IconArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
        </div>
        <TabsContent value="weekly">
          <Wall items={weekly} label="Weekly programs" />
        </TabsContent>
        <TabsContent value="events">
          <Wall items={eventItems} label="Events" />
        </TabsContent>
      </Tabs>
    </section>
  )
}
