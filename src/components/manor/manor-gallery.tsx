"use client"

// Gallery that follows the page scroll: three full-width columns of hall photos glide up and down at
// different speeds as you scroll (Aceternity "Parallax Scroll", driven by the page scroll with Motion
// useScroll). Nothing is pinned, so scrolling feels normal. Click a photo for the full-size viewer
// (shadcn Dialog) with sliding transitions. Tabler icons.

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight } from "@tabler/icons-react"

import { manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { BlurFade } from "@/components/ui/blur-fade"

const CAPTIONS = ["The head table and stage", "Round guest tables", "Floral arch and seating", "The flower wall", "The full room", "Stage, side view"]
// Column order, with taller and shorter tiles alternating for rhythm.
const COLUMNS = [
  [0, 3, 1],
  [2, 4, 5],
  [1, 5, 0],
]
const RATIOS = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[1/1]"]

export function ManorGallery() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.5 })
  const up = useTransform(p, [0, 1], reduce ? [0, 0] : [100, -140])
  const down = useTransform(p, [0, 1], reduce ? [0, 0] : [-40, 150])
  const n = manorPhotos.length
  const [open, setOpen] = useState<number | null>(null)
  const [dir, setDir] = useState(1)
  const go = (d: number) => {
    setDir(d)
    setOpen((k) => (k === null ? k : (k + d + n) % n))
  }

  return (
    <section aria-labelledby="gal-title" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--m-ivory),#f2e9e1_50%,var(--m-ivory))] py-[clamp(64px,8vw,112px)]">
      <BlurFade inView className="mx-auto flex max-w-[1760px] flex-wrap items-end justify-between gap-4 px-[clamp(18px,4vw,64px)]">
        <div>
          <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">Gallery</p>
          <h2 id="gal-title" className="font-display mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02] font-semibold">
            Dressed for the big day
          </h2>
        </div>
        <p className="text-[var(--m-muted)]">Tap any photo to see it full size.</p>
      </BlurFade>

      <div ref={ref} className="mx-auto mt-20 grid max-w-[1760px] grid-cols-2 items-start gap-4 px-[clamp(18px,4vw,64px)] md:grid-cols-3 md:gap-6">
        {COLUMNS.map((col, ci) => (
          <motion.div key={ci} style={{ y: ci === 1 ? down : up }} className={ci === 2 ? "hidden flex-col gap-4 md:flex md:gap-6" : "flex flex-col gap-4 md:gap-6"}>
            {col.map((pi, k) => (
              <button
                key={`${ci}-${k}`}
                type="button"
                onClick={() => {
                  setDir(1)
                  setOpen(pi)
                }}
                aria-label={`View larger: ${manorPhotos[pi].alt}`}
                className="group relative block overflow-hidden rounded-[26px] text-left shadow-[0_26px_60px_-36px_rgba(47,36,32,.6)] focus-visible:outline-3 focus-visible:outline-offset-4"
              >
                <div className={`relative ${RATIOS[(ci + k) % 3]}`}>
                  <Image src={manorPhotos[pi].src} alt="" fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                </div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-3 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-display text-[1.35rem] leading-tight font-semibold">{CAPTIONS[pi]}</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/90 text-[var(--m-rose-deep)]">
                    <IconArrowsMaximize className="size-5" stroke={1.8} />
                  </span>
                </span>
              </button>
            ))}
          </motion.div>
        ))}
      </div>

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
                  {CAPTIONS[open]}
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
