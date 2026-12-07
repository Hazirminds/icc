"use client"

// Hero adapted from Aceternity UI "Images Slider": the hall photos slide in one after another
// behind the title. ICC changes: next/image, pause and previous/next controls, respects reduced motion.

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"

import { manorPhotos } from "@/lib/manor-data"

export function ManorHero({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const n = manorPhotos.length

  useEffect(() => {
    if (!playing || reduce) return
    const id = setInterval(() => setI((x) => (x + 1) % n), 5000)
    return () => clearInterval(id)
  }, [playing, reduce, n])

  const ctl = "grid size-11 place-items-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md hover:bg-black/55"

  return (
    <div className="relative isolate flex min-h-[540px] flex-col justify-end overflow-hidden rounded-[28px] bg-night text-white [perspective:1000px] md:min-h-[min(80vh,780px)]">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0 -z-10"
          initial={reduce ? { opacity: 0 } : { scale: 0.92, rotateX: 25, opacity: 0 }}
          animate={{ scale: 1, rotateX: 0, opacity: 1, transition: { duration: 0.6, ease: [0.645, 0.045, 0.355, 1] } }}
          exit={reduce ? { opacity: 0 } : { opacity: 1, y: "-150%", transition: { duration: 1 } }}
        >
          <Image src={manorPhotos[i].src} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.62)_0%,rgba(0,0,0,.2)_55%,transparent_80%),linear-gradient(0deg,rgba(0,0,0,.6),transparent_55%)]" />
      <p className="sr-only" aria-live="polite">
        Photo {i + 1} of {n}: {manorPhotos[i].alt}
      </p>

      {children}

      <div className="absolute right-[clamp(14px,2vw,28px)] bottom-[clamp(84px,8vw,112px)] flex gap-2 md:bottom-[clamp(22px,3vw,40px)]">
        <button type="button" className={ctl} aria-label="Previous photo" onClick={() => setI((x) => (x - 1 + n) % n)}>
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" className={ctl} aria-label={playing ? "Pause slideshow" : "Play slideshow"} aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
        <button type="button" className={ctl} aria-label="Next photo" onClick={() => setI((x) => (x + 1) % n)}>
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  )
}
