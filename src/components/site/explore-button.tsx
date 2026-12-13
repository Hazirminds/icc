"use client"

// "Explore the masjid": a glassy pill inside a slowly turning gradient ring, with two soft halos
// pulsing outward, and a soft shine that glides across the pill every few seconds (and on hover).
// The icon is the Cary Masjid's own dome and entrance, from its logo. Calm motion that stops for
// visitors who prefer reduced motion.

import { motion, useReducedMotion } from "motion/react"
import { IconArrowRight } from "@tabler/icons-react"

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
        className="group relative inline-flex min-h-[68px] items-center gap-3.5 overflow-hidden rounded-full bg-white/95 py-2 pr-6 pl-2 text-[1.15rem] font-bold whitespace-nowrap text-foreground shadow-[0_24px_60px_-18px_rgba(0,0,0,.7)] backdrop-blur-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <span aria-hidden className="explore-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(105deg,transparent_20%,rgba(255,255,255,.95)_50%,transparent_80%)] mix-blend-soft-light" />
        <span aria-hidden className="explore-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-[linear-gradient(105deg,transparent,color-mix(in_srgb,var(--primary-2)_35%,transparent),transparent)]" />
        {/* The Cary Masjid itself: the dome and entrance from the masjid's logo, in a white circle */}
        <span className="relative block size-[52px] shrink-0 overflow-hidden rounded-full bg-white shadow-[0_8px_18px_-8px_color-mix(in_srgb,var(--primary)_80%,transparent)] ring-2 ring-primary transition-transform duration-500 group-hover:scale-110">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/icc-logo.webp" alt="" className="absolute top-[5px] left-[-53px] h-auto w-[140px] max-w-none" />
        </span>
        <span className="relative">Explore the masjid</span>
        <IconArrowRight aria-hidden className="relative size-5 text-primary transition-transform group-hover:translate-x-1" stroke={2} />
      </button>
    </motion.div>
  )
}
