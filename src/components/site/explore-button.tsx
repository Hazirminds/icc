"use client"

// "Explore the masjid": a glassy pill inside a slowly turning gradient ring, with two soft halos
// pulsing outward. Calm motion that stops for visitors who prefer reduced motion.

import { motion, useReducedMotion } from "motion/react"
import { IconArrowRight, IconCompass } from "@tabler/icons-react"

export function ExploreButton({ onClick, delay = 0 }: { onClick: () => void; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 12 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 20, delay }}
      className="relative"
    >
      <span aria-hidden className="explore-halo pointer-events-none absolute inset-0 rounded-full border-2 border-white/70" />
      <span aria-hidden className="explore-halo pointer-events-none absolute inset-0 rounded-full border-2 border-white/50 [animation-delay:1.3s]" />
      <span aria-hidden className="explore-ring absolute -inset-[3px] rounded-full opacity-90 blur-[0.5px]" />
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="true"
        className="group relative inline-flex min-h-[68px] items-center gap-3.5 rounded-full bg-white/95 py-2 pr-6 pl-2 text-[1.15rem] font-bold whitespace-nowrap text-foreground shadow-[0_24px_60px_-18px_rgba(0,0,0,.7)] backdrop-blur-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <span className="grid size-[52px] place-items-center rounded-full bg-primary text-white shadow-[inset_0_-6px_12px_rgba(0,0,0,.18)]">
          <IconCompass aria-hidden className="size-7 transition-transform duration-700 group-hover:rotate-[160deg]" stroke={1.7} />
        </span>
        Explore the masjid
        <IconArrowRight aria-hidden className="size-5 text-primary transition-transform group-hover:translate-x-1" stroke={2} />
      </button>
    </motion.div>
  )
}
