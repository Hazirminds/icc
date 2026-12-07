"use client"

// Scroll-driven gallery: the section pins while you scroll with the mouse wheel or trackpad, and the
// photos glide sideways. The photo in focus opens up wider with its caption, following the Aceternity
// "Testimonials Photo Carousel (tall)" design, but driven by scroll instead of buttons (Motion
// useScroll). Click a photo for the full-size viewer (shadcn Dialog). Reduced motion falls back to a
// normal sideways-scrolling row. Tabler icons.

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight, IconMouse } from "@tabler/icons-react"

import { manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const CAPTIONS = ["The head table and stage", "Round guest tables", "Floral arch and seating", "The flower wall", "The full room", "Stage, side view"]

function Card({ i, active, onOpen }: { i: number; active: boolean; onOpen: () => void }) {
  const p = manorPhotos[i]
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`View larger: ${p.alt}`}
      animate={{ width: active ? "min(52vw, 820px)" : "min(24vw, 360px)" }}
      transition={{ type: "spring", stiffness: 160, damping: 26 }}
      className="group relative h-[min(58svh,600px)] shrink-0 overflow-hidden rounded-[28px] text-left shadow-[0_30px_70px_-40px_rgba(47,36,32,.6)] max-md:!w-[78vw] focus-visible:outline-3 focus-visible:outline-offset-4"
    >
      <Image src={p.src} alt="" fill sizes="(max-width: 768px) 80vw, 52vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
      <motion.div
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 10 }}
        transition={{ duration: 0.35, delay: active ? 0.15 : 0 }}
        className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white md:p-8"
      >
        <span>
          <span className="text-[0.8rem] font-semibold tracking-[0.16em] text-white/75 uppercase">{String(i + 1).padStart(2, "0")}</span>
          <span className="font-display mt-1 block text-[clamp(1.5rem,2.4vw,2.4rem)] leading-tight font-semibold">{CAPTIONS[i]}</span>
        </span>
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-white/90 text-[var(--m-rose-deep)]">
          <IconArrowsMaximize className="size-5" stroke={1.8} />
        </span>
      </motion.div>
    </motion.button>
  )
}

export function ManorGallery() {
  const reduce = useReducedMotion()
  const n = manorPhotos.length
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const [dir, setDir] = useState(1)

  // Vertical scroll through the pinned section -> sideways movement of the track.
  const { scrollYProgress } = useScroll({ target: pin, offset: ["start start", "end end"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, (v) => {
    const el = track.current
    if (!el) return 0
    const row = el.firstElementChild as HTMLElement | null
    const max = (row?.scrollWidth ?? 0) - el.clientWidth
    return -Math.max(0, max) * v
  })
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.round(v * (n - 1)))))

  const go = (d: number) => {
    setDir(d)
    setOpen((k) => (k === null ? k : (k + d + n) % n))
  }

  const heading = (
    <div className="mx-auto flex w-full max-w-[1760px] flex-wrap items-end justify-between gap-4 px-[clamp(18px,4vw,64px)]">
      <div>
        <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">Gallery</p>
        <h2 id="gal-title" className="font-display mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02] font-semibold">
          Dressed for the big day
        </h2>
      </div>
      <p className="flex items-center gap-2 text-[var(--m-muted)]">
        <IconMouse aria-hidden className="size-5 text-[var(--m-rose)]" stroke={1.6} />
        Scroll to move through the photos. Tap one to open it.
      </p>
    </div>
  )

  return (
    <section aria-labelledby="gal-title" className="relative bg-[linear-gradient(180deg,var(--m-ivory),#f2e9e1_50%,var(--m-ivory))]">
      {reduce ? (
        <div className="py-[clamp(64px,8vw,112px)]">
          {heading}
          <div className="mt-10 flex snap-x gap-4 overflow-x-auto px-[clamp(18px,4vw,64px)] pb-4">
            {manorPhotos.map((_, i) => (
              <div key={i} className="snap-start">
                <Card i={i} active={i === 0} onOpen={() => setOpen(i)} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Tall wrapper gives the scroll distance; the inner frame stays pinned while photos move.
        <div ref={pin} style={{ height: `${n * 55 + 60}vh` }} className="relative">
          <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 overflow-hidden pt-24 pb-8">
            {heading}
            <div ref={track} className="overflow-hidden">
              <motion.div style={{ x }} className="flex w-max items-end gap-4 px-[clamp(18px,4vw,64px)] md:gap-5">
                {manorPhotos.map((_, i) => (
                  <Card key={i} i={i} active={i === active} onOpen={() => setOpen(i)} />
                ))}
              </motion.div>
            </div>
            <div aria-hidden className="mx-auto flex w-[min(320px,60vw)] gap-1.5">
              {manorPhotos.map((_, i) => (
                <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= active ? "bg-[var(--m-rose-deep)]" : "bg-[var(--m-line)]")} />
              ))}
            </div>
          </div>
        </div>
      )}

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="max-w-[min(96vw,1280px)] gap-0 overflow-hidden border-0 bg-[#2f2420] p-0 text-white sm:max-w-[min(96vw,1280px)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1)
            if (e.key === "ArrowLeft") go(-1)
          }}
        >
          {open !== null && (
            <>
              <DialogTitle className="sr-only">
                Photo {open + 1} of {n}: {manorPhotos[open].alt}
              </DialogTitle>
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <AnimatePresence initial={false} custom={dir}>
                  <motion.div
                    key={open}
                    initial={reduce ? { opacity: 0 } : { x: `${dir * 30}%`, opacity: 0, scale: 1.04 }}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { x: `${dir * -30}%`, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 30 }}
                    className="absolute inset-0"
                  >
                    <Image src={manorPhotos[open].src} alt={manorPhotos[open].alt} fill sizes="96vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <p className="text-[0.92rem] text-white/80">
                  <span className="mr-2 text-[1.05rem] font-semibold text-[#eadcc4]">
                    {open + 1}/{n}
                  </span>
                  {manorPhotos[open].alt}
                </p>
                <div className="mr-10 flex gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <IconChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <IconChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
