"use client"

// Flyer carousel (shadcn Carousel on Embla, free-flowing with a soft glide), matching what
// carymasjid.org features on its home page:
// "Weekly programs" = its 12 Key Programs, in the same order; "Events" = anything running now or coming up,
// the Iqra Academy job opening, and the latest events. Posters show at their own shape, with no dark overlay.

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures"
import Link from "next/link"
import { IconArrowRight, IconArrowUpRight, IconCalendarEvent, IconChevronLeft, IconChevronRight, IconRepeat, IconX } from "@tabler/icons-react"

import { events } from "@/lib/events-data"
import { about } from "@/lib/about-data"
import { useNow } from "@/hooks/use-now"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { SaveHeart } from "@/components/site/save-heart"
import { cn } from "@/lib/utils"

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

type Flyer = { key: string; title: string; when: string; text?: string; src?: string; w?: number; h?: number; href?: string; external?: boolean; recurring?: boolean; tag?: string }

/** One program card. Tapping it grows the card into the program's details, right on this page
 *  (the poster and title fly into the panel: Motion shared layout). The heart saves it. */
function FlyerCard({ f, priority, onOpen, hidden }: { f: Flyer; priority?: boolean; onOpen: () => void; hidden?: boolean }) {
  return (
    <div className="group relative block h-full w-full rounded-[22px] bg-white p-2 pb-3 text-left ring-1 ring-border transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_color-mix(in_srgb,var(--primary)_45%,transparent)] has-[button:focus-visible]:-translate-y-1 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span className="fx pointer-events-none absolute inset-0 rounded-[inherit]">
        <GlowingEffect spread={36} glow proximity={56} inactiveZone={0.05} borderWidth={2} disabled={false} />
      </span>
      <SaveHeart id={`program:${f.key}`} title={f.title} className="absolute top-4 right-4" />
      {f.src ? (
        <motion.span layoutId={`flyer-img-${f.key}`} className={cn("relative block aspect-[4/5] overflow-hidden rounded-[16px] bg-[#eef1f1]", hidden && "invisible")}>
          <Image src={f.src} alt="" fill sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 22vw" priority={priority} className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
          <span aria-hidden className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-1.5 rounded-full bg-[#12202e]/85 px-3 py-2 text-[0.86rem] font-semibold text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-has-[button:focus-visible]:translate-y-0 group-has-[button:focus-visible]:opacity-100">
            Learn more <IconArrowRight className="size-4" />
          </span>
        </motion.span>
      ) : (
        <span className="flex aspect-[4/5] flex-col justify-end rounded-[16px] bg-mint p-5">
          <IconRepeat aria-hidden className="mb-auto size-7 text-primary" stroke={1.6} />
          <span className="text-[1rem] leading-snug text-foreground/80">{f.text ?? f.when}</span>
        </span>
      )}
      <span className="mt-3 block px-1">
        {f.tag && <span className="mb-1 inline-block rounded-full bg-primary px-2.5 py-0.5 text-[0.78rem] font-semibold text-white">{f.tag}</span>}
        <motion.span layoutId={`flyer-title-${f.key}`} className="block leading-snug font-bold">
          <button type="button" onClick={onOpen} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-[22px] after:content-[''] focus-visible:outline-none">
            {f.title}
          </button>
        </motion.span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[0.9rem] text-muted-foreground">
          {f.recurring ? <IconRepeat aria-hidden className="size-4 shrink-0 text-primary" stroke={1.8} /> : <IconCalendarEvent aria-hidden className="size-4 shrink-0 text-primary" stroke={1.8} />}
          {f.when}
        </span>
      </span>
    </div>
  )
}

/** The program's details: the card's poster and title grow into this panel. Escape, the close
 *  button or a click outside shrink it back; the arrows step through the programs. */
function FlyerDetails({ items, open, setOpen }: { items: Flyer[]; open: number | null; setOpen: (i: number | null) => void }) {
  const f = open === null ? null : items[open]
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const go = (d: number) => open !== null && setOpen((open + d + items.length) % items.length)
  const close = () => {
    const back = returnTo.current // the card's button, to return focus to
    setOpen(null)
    requestAnimationFrame(() => back?.focus({ preventScroll: true }))
  }

  useEffect(() => {
    if (open === null) return
    if (!returnTo.current) returnTo.current = document.activeElement as HTMLElement
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    window.iccLenis?.stop()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      window.iccLenis?.start()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-bind only when another program opens
  }, [open])
  useEffect(() => {
    if (open === null) returnTo.current = null
  }, [open])

  return (
    <AnimatePresence>
      {f && open !== null && (
        <div className="fixed inset-0 z-[95] grid place-items-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="flyer-detail-title">
          <motion.div className="absolute inset-0 bg-black/55 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.div
            className="relative grid max-h-[92svh] w-full max-w-[980px] overflow-y-auto rounded-[28px] bg-white shadow-2xl md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div layoutId={f.src ? `flyer-img-${f.key}` : undefined} className="relative aspect-[4/5] bg-[#eef1f1] md:aspect-auto md:min-h-[560px]">
              {f.src ? (
                <Image src={f.src} alt={`Flyer: ${f.title}`} fill sizes="(max-width: 768px) 94vw, 520px" className="object-contain p-3" />
              ) : (
                <span className="grid size-full place-items-center">
                  <IconRepeat aria-hidden className="size-14 text-primary" stroke={1.4} />
                </span>
              )}
            </motion.div>
            <div className="flex flex-col gap-4 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                {f.tag ? <span className="w-fit rounded-full bg-primary px-3 py-1 text-[0.82rem] font-semibold text-white">{f.tag}</span> : <span />}
                <span className="flex gap-2">
                  <SaveHeart id={`program:${f.key}`} title={f.title} className="border bg-white shadow-none" />
                  <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full border bg-white hover:border-primary">
                    <IconX className="size-5" />
                  </button>
                </span>
              </div>
              <motion.h2 layoutId={`flyer-title-${f.key}`} id="flyer-detail-title" className="font-sans text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-bold tracking-[-0.02em]">
                {f.title}
              </motion.h2>
              <p className="flex items-center gap-2 text-[1.05rem] font-semibold text-primary">
                {f.recurring ? <IconRepeat aria-hidden className="size-5 shrink-0" stroke={1.8} /> : <IconCalendarEvent aria-hidden className="size-5 shrink-0" stroke={1.8} />}
                {f.when}
              </p>
              <p className="text-[1.02rem] leading-relaxed text-foreground/80">
                {f.text || (f.recurring ? "A regular program at the Islamic Center of Cary. Everyone is welcome. The flyer has the full details." : "The flyer has the full details.")}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {f.href &&
                  (f.external ? (
                    <a href={f.href} target="_blank" rel="noreferrer" className="btn-shine inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-white">
                      See it on the masjid calendar <IconArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={f.href} onClick={() => setOpen(null)} className="btn-shine inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-white">
                      Go to the program page <IconArrowRight aria-hidden className="size-4" />
                    </Link>
                  ))}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(null)
                    window.dispatchEvent(new CustomEvent("icc:connect"))
                  }}
                  className="inline-flex min-h-11 items-center rounded-full border bg-white px-5 font-semibold hover:border-primary"
                >
                  Talk to a person
                </button>
              </div>
              <div className="flex items-center justify-between border-t pt-4 text-[0.92rem] text-muted-foreground">
                <span>
                  {open + 1} of {items.length}
                </span>
                <span className="flex gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous program" className="grid size-11 place-items-center rounded-full border bg-white hover:border-primary">
                    <IconChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next program" className="grid size-11 place-items-center rounded-full border bg-white hover:border-primary">
                    <IconChevronRight className="size-5" />
                  </button>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

/** A soft, free-flowing row: drag, swipe or use a trackpad sideways; the arrows glide one card at a time.
 *  It never moves by itself and never takes over the page's up-and-down scrolling. */
function Row({ items, label }: { items: Flyer[]; label: string }) {
  const [wheel] = useState(() => WheelGesturesPlugin({ forceWheelAxis: "x" }))
  const reduce = useReducedMotion()
  const [api, setApi] = useState<CarouselApi>()
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (!api) return
    const update = () => setProgress(Math.max(0, Math.min(1, api.scrollProgress())))
    const raf = requestAnimationFrame(update)
    api.on("scroll", update).on("reInit", update).on("select", update)
    return () => {
      cancelAnimationFrame(raf)
      api.off("scroll", update).off("reInit", update).off("select", update)
    }
  }, [api])

  return (
    <>
      <Carousel
        setApi={setApi}
        opts={{ align: "start", dragFree: true, containScroll: "trimSnaps", duration: reduce ? 20 : 42, skipSnaps: true }}
        plugins={[wheel]}
        aria-label={label}
        className="mt-6 [&_[data-slot=carousel-content]]:py-3"
      >
        <CarouselContent className="-ml-4">
          {items.map((f, i) => (
            <CarouselItem key={f.key} className="basis-[78%] pl-4 sm:basis-1/2 md:basis-1/3 xl:basis-1/4 2xl:basis-1/5">
              <FlyerCard f={f} priority={i < 4} onOpen={() => setOpen(i)} hidden={open === i} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4 flex items-center justify-between gap-6">
          <div aria-hidden className="h-1.5 max-w-[420px] flex-1 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full rounded-full bg-primary transition-[width] duration-150 ease-out" style={{ width: `${Math.max(8, progress * 100)}%` }} />
          </div>
          <div className="relative flex gap-2">
            <CarouselPrevious className="static size-11 translate-none" />
            <CarouselNext className="static size-11 translate-none" />
          </div>
        </div>
      </Carousel>
      <FlyerDetails items={items} open={open} setOpen={setOpen} />
    </>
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

  const current = upcoming.filter((f): f is Flyer => !!f)
  const items = [...current, ...weekly]

  return (
    <section aria-labelledby="flyers-title" className="pb-[clamp(40px,5vw,72px)]">
      <h2 id="flyers-title" className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
        Current and weekly programs
      </h2>
      <p className="mt-2 text-[1.05rem] text-muted-foreground">Swipe, drag or use the arrows. Tap a program to learn more.</p>
      <Row items={items} label="Program flyers" />
    </section>
  )
}
