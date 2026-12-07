"use client"

// Hero: Aceternity 3D Marquee of the hall photos on a plum night background, Magic UI Particles
// (gold dust), Magic UI Sparkles Text title, Magic UI Word Rotate, Magic UI Shimmer Button and
// Aceternity Hover Border Gradient. Icons: Tabler (Aceternity's icon set).

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { IconArrowDown, IconChefHat, IconHeadset, IconMapPin, IconSparkles, IconUsersGroup } from "@tabler/icons-react"

import { manor, manorPhotos } from "@/lib/manor-data"
import { ThreeDMarquee } from "@/components/ui/3d-marquee"
import { Particles } from "@/components/ui/particles"
import { SparklesText } from "@/components/ui/sparkles-text"
import { WordRotate } from "@/components/ui/word-rotate"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { NumberTicker } from "@/components/ui/number-ticker"
import { useReceptionist } from "@/components/site/receptionist"

const SPARKLE_COLORS = { first: "#F4E4BF", second: "#F3DADD" }
const OCCASIONS = ["weddings", "walimas", "nikahs", "aqiqahs", "community dinners"]
// 3D Marquee wants many tiles: repeat the six hall photos in a pleasing order.
const marqueeImages = [0, 1, 2, 3, 4, 5, 2, 0, 4, 1, 5, 3, 1, 4, 0, 5, 3, 2, 5, 2, 3, 0, 1, 4].map((i) => manorPhotos[i].src)

export function ManorHero() {
  const reduce = useReducedMotion()
  const { connect } = useReceptionist()

  return (
    <section aria-labelledby="manor-title" className="relative isolate overflow-hidden bg-[var(--m-plum)] text-white">
      {/* Moving wall of hall photos */}
      <div aria-hidden className="absolute inset-y-[-10%] right-[-25%] left-[15%] -z-20 opacity-95 max-md:left-[-20%]">
        <ThreeDMarquee images={marqueeImages} className="h-full rounded-none max-sm:h-full" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(42,27,42,.97)_0%,rgba(42,27,42,.9)_35%,rgba(42,27,42,.45)_62%,rgba(42,27,42,.1)_100%)] max-md:bg-[linear-gradient(180deg,rgba(42,27,42,.6),rgba(42,27,42,.92)_45%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[var(--m-plum)] to-transparent" />
      <Particles className="absolute inset-0 -z-10" quantity={reduce ? 0 : 90} color="#E9D4A3" size={0.6} staticity={40} ease={60} />

      <div className="mx-auto flex min-h-[min(92svh,860px)] max-w-[1400px] flex-col justify-center px-[clamp(18px,4vw,64px)] pt-10 pb-16">
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-[0.88rem] text-white/70"
        >
          <Link href="/" className="hover:text-white hover:underline">
            Home
          </Link>
          <span aria-hidden className="px-1.5">/</span>
          <span aria-current="page">Le Crystal Manor</span>
        </motion.nav>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--m-gold)]/40 bg-white/5 px-3.5 py-1.5 text-[0.82rem] font-semibold tracking-[0.14em] text-[var(--m-gold-soft)] uppercase backdrop-blur-md"
        >
          <IconSparkles aria-hidden className="size-4" stroke={1.6} /> Banquet hall · Islamic Center of Cary
        </motion.p>

        <h1 id="manor-title" className="mt-5">
          <SparklesText colors={SPARKLE_COLORS} sparklesCount={reduce ? 0 : 12} className="font-display text-[clamp(3.2rem,8.5vw,7.8rem)] leading-[0.95] font-semibold">
            <span className="gold-text">Le Crystal Manor</span>
          </SparklesText>
        </h1>

        <p className="mt-5 min-h-[2.2em] text-[clamp(1.25rem,2.4vw,2rem)] font-light text-white/90">
          A graceful hall for{" "}
          <WordRotate words={OCCASIONS} className="font-display min-w-[6ch] text-[1.12em] whitespace-nowrap font-semibold text-[var(--m-blush)] italic" />
        </p>
        <p className="mt-3 max-w-[52ch] text-[1.05rem] text-white/70">
          White linens, crystal chandeliers and a stage for your head table, on the masjid campus in Cary.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#reserve" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m-gold)]">
            <ShimmerButton
              tabIndex={-1}
              background="linear-gradient(110deg,#b38a43,#c6a15b 45%,#e3c88d)"
              shimmerColor="#fff8e6"
              className="h-14 px-7 text-[1.02rem] font-bold text-[var(--m-plum)]"
            >
              <span className="flex items-center gap-2">
                Request a date <IconArrowDown aria-hidden className="size-5" stroke={2} />
              </span>
            </ShimmerButton>
          </a>
          <HoverBorderGradient
            as="button"
            type="button"
            onClick={() => connect("hall")}
            containerClassName="rounded-full [--hbg:#2a1b2a]"
            className="flex h-[52px] items-center gap-2 bg-[var(--m-plum)] px-6 font-semibold text-white"
          >
            <IconHeadset aria-hidden className="size-5 text-[var(--m-gold-soft)]" stroke={1.7} /> Talk to a person
          </HoverBorderGradient>
        </div>

        <ul className="mt-12 grid max-w-[760px] grid-cols-1 gap-3 min-[460px]:grid-cols-3">
          {[
            { Icon: IconUsersGroup, value: <><NumberTicker value={manor.capacity} className="text-white" /> guests</>, label: "seated capacity" },
            { Icon: IconChefHat, value: "Kitchen", label: "commercial, on site" },
            { Icon: IconMapPin, value: "Cary, NC", label: "on the masjid campus" },
          ].map(({ Icon, value, label }, i) => (
            <motion.li
              key={label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] px-4 py-3 backdrop-blur-md"
            >
              <Icon aria-hidden className="size-7 shrink-0 text-[var(--m-gold)]" stroke={1.5} />
              <span>
                <b className="block text-[1.15rem] font-semibold">{value}</b>
                <span className="text-[0.82rem] text-white/60">{label}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
