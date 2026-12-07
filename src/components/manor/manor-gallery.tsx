"use client"

// Gallery: Aceternity "Parallax Scroll" (three columns drifting at different speeds as you scroll the
// page) and a lightbox built on shadcn Dialog with sliding photo transitions. Plus a Magic UI Marquee
// ribbon of the hall. Tabler icons.

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight } from "@tabler/icons-react"

import { manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Marquee } from "@/components/ui/marquee"
import { BlurFade } from "@/components/ui/blur-fade"

const COLUMNS = [
  [0, 3],
  [1, 4, 2],
  [5, 2],
]

export function ManorGallery() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const up = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -60])
  const down = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 110])
  const [open, setOpen] = useState<number | null>(null)
  const [dir, setDir] = useState(1)
  const n = manorPhotos.length
  const go = (d: number) => {
    setDir(d)
    setOpen((i) => (i === null ? i : (i + d + n) % n))
  }

  return (
    <section aria-labelledby="gal-title" className="relative overflow-hidden bg-[linear-gradient(180deg,var(--m-ivory),#f7e9e6_45%,var(--m-ivory))] py-[clamp(64px,8vw,120px)]">
      <div className="mx-auto max-w-[1400px] px-[clamp(18px,4vw,64px)]">
        <BlurFade inView className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">Gallery</p>
            <h2 id="gal-title" className="font-display mt-2 text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-semibold">
              Dressed for the big day
            </h2>
          </div>
          <p className="max-w-[36ch] text-[var(--m-muted)]">Tap any photo to see it full size. Use the arrow keys to move between photos.</p>
        </BlurFade>

        <div ref={ref} className="mt-16 grid grid-cols-2 items-start gap-4 md:grid-cols-3 md:gap-6">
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
                  className="group relative block overflow-hidden rounded-[24px] shadow-[0_24px_50px_-30px_rgba(43,32,38,.55)] focus-visible:outline-3 focus-visible:outline-offset-4"
                >
                  <div className={k % 2 === 0 ? "relative aspect-[4/5]" : "relative aspect-[4/3]"}>
                    <Image src={manorPhotos[pi].src} alt="" fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                  </div>
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[var(--m-plum)]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span aria-hidden className="absolute right-4 bottom-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white/90 text-[var(--m-rose-deep)] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <IconArrowsMaximize className="size-5" stroke={1.8} />
                  </span>
                </button>
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ribbon */}
      <Marquee pauseOnHover className="mt-14 [--duration:45s] [--gap:1rem]" aria-hidden>
        {manorPhotos.map((p) => (
          <div key={p.src} className="relative h-28 w-48 overflow-hidden rounded-2xl opacity-90 md:h-36 md:w-64">
            <Image src={p.src} alt="" fill sizes="256px" className="object-cover" />
          </div>
        ))}
      </Marquee>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="max-w-[min(96vw,1180px)] gap-0 overflow-hidden border-0 bg-[#2a1b2a] p-0 text-white sm:max-w-[min(96vw,1180px)]"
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
                    custom={dir}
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
                  <span className="mr-2 text-[1.05rem] font-semibold text-[#ead8b0]">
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
