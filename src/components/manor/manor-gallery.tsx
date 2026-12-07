"use client"

// Gallery: a tight, aligned bento grid (10px gaps, shared row heights) so every edge lines up.
// The frames stay still; inside each frame the photo drifts slightly as you scroll the page
// (parallax inside the frame, from Aceternity "Parallax Scroll", driven by Motion useScroll).
// Click a photo for the full-size viewer (shadcn Dialog). Tabler icons.

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight } from "@tabler/icons-react"

import { manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const CAPTIONS = ["The head table and stage", "Round guest tables", "Floral arch and seating", "The flower wall", "The full room", "Stage, side view"]

// 12-column grid: a large feature photo and five supporting photos, all on shared row lines.
const TILES = [
  { photo: 0, cls: "col-span-12 md:col-span-7 md:row-span-2" },
  { photo: 2, cls: "col-span-6 md:col-span-5" },
  { photo: 1, cls: "col-span-6 md:col-span-5" },
  { photo: 3, cls: "col-span-6 md:col-span-4" },
  { photo: 4, cls: "col-span-6 md:col-span-4" },
  { photo: 5, cls: "col-span-12 md:col-span-4" },
]

function Tile({ photo, cls, drift, onOpen }: { photo: number; cls: string; drift: MotionValue<string>; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View larger: ${manorPhotos[photo].alt}`}
      className={cn("group relative overflow-hidden rounded-[18px] bg-[var(--m-blush)] text-left focus-visible:outline-3 focus-visible:outline-offset-2", cls)}
    >
      <motion.div style={{ y: drift }} className="absolute -inset-y-[8%] inset-x-0 motion-reduce:!transform-none">
        <Image src={manorPhotos[photo].src} alt="" fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </motion.div>
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:p-5">
        <span className="font-display text-[1.3rem] leading-tight font-semibold">{CAPTIONS[photo]}</span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/90 text-[var(--m-rose-deep)]">
          <IconArrowsMaximize className="size-[18px]" stroke={1.8} />
        </span>
      </span>
    </button>
  )
}

export function ManorGallery() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  // Same values on server and client; reduced motion is handled in CSS (motion-reduce) to avoid a hydration mismatch.
  const drift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])
  const n = manorPhotos.length
  const [open, setOpen] = useState<number | null>(null)
  const [dir, setDir] = useState(1)
  const go = (d: number) => {
    setDir(d)
    setOpen((k) => (k === null ? k : (k + d + n) % n))
  }

  return (
    <section aria-labelledby="gal-title" className="py-[clamp(56px,7vw,96px)]">
      <div className="mx-auto max-w-[1760px] px-[clamp(18px,4vw,64px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="gal-title" className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] font-semibold">
            Dressed for the big day
          </h2>
          <p className="text-[var(--m-muted)]">Tap any photo to see it full size.</p>
        </div>

        <div ref={ref} className="mt-8 grid auto-rows-[clamp(150px,19vw,300px)] grid-cols-12 gap-2.5">
          {TILES.map((t) => (
            <Tile
              key={t.photo}
              {...t}
              drift={drift}
              onOpen={() => {
                setDir(1)
                setOpen(t.photo)
              }}
            />
          ))}
        </div>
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
                    {open + 1} of {n}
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
