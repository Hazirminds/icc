"use client"

// Hero, light and warm: the hall photos crossfade with a slow zoom in a large framed panel (Motion),
// with a soft blurred copy of the same photo as the page background. Magic UI Word Rotate (kept, as
// requested), Blur Fade, Shimmer Button, Border Beam and Number Ticker; Aceternity Hover Border
// Gradient. Tabler icons.

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconArrowDown, IconHeadset, IconPlayerPauseFilled, IconPlayerPlayFilled, IconToolsKitchen3, IconUsersGroup, IconRosette } from "@tabler/icons-react"

import { manor, manorPhotos } from "@/lib/manor-data"
import { WordRotate } from "@/components/ui/word-rotate"
import { BlurFade } from "@/components/ui/blur-fade"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { BorderBeam } from "@/components/ui/border-beam"
import { NumberTicker } from "@/components/ui/number-ticker"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { useReceptionist } from "@/components/site/receptionist"
import { cn } from "@/lib/utils"

const OCCASIONS = ["weddings", "walimas", "nikahs", "aqiqahs", "community dinners"]
const SLIDES = [0, 2, 1, 3, 5, 4].map((i) => manorPhotos[i])

export function ManorHero() {
  const reduce = useReducedMotion()
  const { connect } = useReceptionist()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing || reduce) return
    const id = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 5500)
    return () => clearInterval(id)
  }, [playing, reduce])

  const slide = SLIDES[i]

  return (
    <section aria-labelledby="manor-title" className="relative isolate overflow-hidden">
      {/* Ambient background: the current photo, softly blurred */}
      <AnimatePresence initial={false}>
        <motion.div key={slide.src} aria-hidden className="absolute inset-0 -z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }}>
          <Image src={slide.src} alt="" fill sizes="60vw" className="scale-110 object-cover opacity-45 blur-3xl saturate-[.85]" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(246,241,235,.55),rgba(246,241,235,.92)_70%,var(--m-ivory))]" />

      <div className="mx-auto grid max-w-[1760px] items-center gap-10 px-[clamp(18px,4vw,64px)] pt-8 pb-16 lg:min-h-[min(80svh,720px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-[0.88rem] text-[var(--m-muted)]">
            <Link href="/" className="hover:text-[var(--m-ink)] hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Le Crystal Manor</span>
          </nav>
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--m-line)] bg-white/70 px-3.5 py-1.5 text-[0.8rem] font-semibold tracking-[0.12em] text-[var(--m-rose-deep)] uppercase backdrop-blur">
            <IconRosette aria-hidden className="size-4" stroke={1.7} /> Banquet hall · Islamic Center of Cary
          </p>
          <BlurFade delay={0.1} duration={0.7}>
            <h1 id="manor-title" className="font-display mt-5 text-[clamp(3rem,6.2vw,5.6rem)] leading-[0.95] font-semibold text-balance text-[var(--m-plum)]">
              Le Crystal Manor
            </h1>
          </BlurFade>
          <p className="mt-5 text-[clamp(1.25rem,2.2vw,1.85rem)] font-light text-[var(--m-ink)]">
            A graceful hall for{" "}
            <WordRotate words={OCCASIONS} className="font-display min-w-[6ch] text-[1.15em] font-semibold whitespace-nowrap text-[var(--m-rose)] italic" />
          </p>
          <p className="mt-3 max-w-[46ch] text-[1.05rem] text-[var(--m-muted)]">
            White linens, crystal chandeliers and a stage for your head table, on the masjid campus in Cary.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#reserve" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4">
              <ShimmerButton tabIndex={-1} background="#2f2420" shimmerColor="#eadcc4" className="h-14 px-7 text-[1.02rem] font-semibold">
                <span className="flex items-center gap-2">
                  Request a date <IconArrowDown aria-hidden className="size-5" stroke={1.8} />
                </span>
              </ShimmerButton>
            </a>
            <HoverBorderGradient
              as="button"
              type="button"
              onClick={() => connect("hall")}
              containerClassName="rounded-full border-[var(--m-line)] [--hbg:#fffdfa]"
              className="flex h-[52px] items-center gap-2 bg-[var(--m-pearl)] px-6 font-semibold text-[var(--m-ink)]"
            >
              <IconHeadset aria-hidden className="size-5 text-[var(--m-rose)]" stroke={1.7} /> Talk to a person
            </HoverBorderGradient>
          </div>
        </div>

        {/* Photo panel */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-[var(--m-blush)] shadow-[0_40px_90px_-40px_rgba(47,36,32,.55)] lg:aspect-[5/4]">
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.src}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 1 }, scale: { duration: 6.5, ease: "easeOut" } } }}
                exit={{ opacity: 0, transition: { duration: 1 } }}
              >
                <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 to-transparent" />
            <BorderBeam size={180} duration={9} colorFrom="#eadcc4" colorTo="#a47864" borderWidth={2} />

            {/* progress + pause */}
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5" aria-hidden>
                {SLIDES.map((s, k) => (
                  <button key={s.src} type="button" tabIndex={-1} onClick={() => setI(k)} className="h-1 flex-1 overflow-hidden rounded-full bg-white/35">
                    <span className={cn("block h-full rounded-full bg-white transition-all", k === i ? "w-full duration-[5500ms] ease-linear" : k < i ? "w-full duration-0" : "w-0 duration-0")} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause photos" : "Play photos"}
                className="grid size-10 place-items-center rounded-full bg-white/85 text-[var(--m-ink)] backdrop-blur"
              >
                {playing ? <IconPlayerPauseFilled className="size-4" /> : <IconPlayerPlayFilled className="size-4" />}
              </button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            Photo {i + 1} of {SLIDES.length}: {slide.alt}
          </p>

          {/* Floating facts */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-6"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-[var(--m-plum)] text-[var(--m-gold-soft)]">
              <IconUsersGroup aria-hidden className="size-6" stroke={1.6} />
            </span>
            <span>
              <b className="block text-[1.35rem] leading-none font-bold text-[var(--m-plum)]">
                <NumberTicker value={manor.capacity} className="text-[var(--m-plum)]" />
              </b>
              <span className="text-[0.82rem] text-[var(--m-muted)]">guests, seated</span>
            </span>
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="absolute -top-5 right-4 hidden items-center gap-2.5 rounded-2xl border border-white/60 bg-white/85 px-4 py-2.5 shadow-xl backdrop-blur-md sm:flex"
          >
            <IconToolsKitchen3 aria-hidden className="size-6 text-[var(--m-rose)]" stroke={1.6} />
            <span className="text-[0.9rem] font-semibold">Commercial kitchen</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
