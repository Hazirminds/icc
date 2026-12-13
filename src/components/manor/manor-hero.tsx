"use client"
// Dec 2026: decorative effects (glow borders, shimmer, particles, beams, tickers) removed for a plainer look.

// Hero, light and warm: the hall photos crossfade with a slow zoom in a large framed panel (Motion),
// with a soft blurred copy of the same photo as the page background. Magic UI Word Rotate (kept, as
// requested), Blur Fade, Shimmer Button, Border Beam and Number Ticker; Aceternity Hover Border
// Gradient. Tabler icons.

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconArrowDown, IconHeadset, IconPlayerPauseFilled, IconPlayerPlayFilled, IconToolsKitchen3, IconUsersGroup } from "@tabler/icons-react"

import { manor, manorPhotos } from "@/lib/manor-data"
import { WordRotate } from "@/components/ui/word-rotate"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { useReceptionist } from "@/components/site/receptionist"
import { cn } from "@/lib/utils"
import { AnimatedTitle } from "@/components/site/animated-title"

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
    <section aria-labelledby="manor-title" className="relative isolate overflow-hidden bg-[var(--m-ivory)]">
      {/* A light, faded view of the hall and its chandeliers behind the title, melting into the page */}
      <div aria-hidden className="fx pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_90%_at_18%_10%,black_20%,transparent_72%)]">
        <Image src="/media/manor/hall-3.webp" alt="" fill sizes="70vw" className="object-cover object-[50%_30%] opacity-[.22] saturate-[.85]" />
      </div>
      <div className="mx-auto grid max-w-[1760px] items-center gap-10 px-[clamp(18px,4vw,64px)] pt-8 pb-16 lg:min-h-[min(80svh,720px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-[0.88rem] text-[var(--m-muted)]">
            <Link href="/" className="hover:text-[var(--m-ink)] hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Le Crystal Manor</span>
          </nav>
          <p className="text-[1rem] font-medium text-[var(--m-rose-deep)]">
            The banquet hall at the Islamic Center of Cary
          </p>
          <BlurFade delay={0.1} duration={0.7}>
            <h1 id="manor-title" className="font-display mt-5 text-[clamp(3rem,6.2vw,5.6rem)] leading-[0.95] font-semibold text-balance text-[var(--m-plum)]">
              <AnimatedTitle>{"Le Crystal Manor"}</AnimatedTitle>
            </h1>
          </BlurFade>
          <p className="mt-6 text-[clamp(1.1rem,1.9vw,2rem)] leading-tight font-light whitespace-nowrap text-[var(--m-ink)]">
            A graceful hall for{" "}
            <WordRotate words={OCCASIONS} className="font-display min-w-[6ch] text-[1.15em] font-semibold whitespace-nowrap text-[var(--m-rose-deep)] italic" />
          </p>
          <p className="mt-3 max-w-[46ch] text-[1.05rem] text-[var(--m-muted)]">
            White linens, crystal chandeliers and a stage for your head table, on the masjid campus in Cary.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#reserve" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4">
              <Button tabIndex={-1} className="h-14 px-7 text-[1.02rem] font-semibold text-white hover:opacity-90" style={{ background: "var(--m-cta)" }}>
                <span className="flex items-center gap-2">
                  Request a date <IconArrowDown aria-hidden className="size-5" stroke={1.8} />
                </span>
              </Button>
            </a>
            <button type="button" onClick={() => connect("hall")} className="flex h-[52px] items-center gap-2 bg-[var(--m-pearl)] px-6 font-semibold text-[var(--m-ink)] rounded-full border border-[var(--m-line)] transition-colors hover:border-[var(--m-rose)]">
              <IconHeadset aria-hidden className="size-5 text-[var(--m-rose)]" stroke={1.7} /> Talk to a person
            </button>
          </div>
        </div>

        {/* Photo panel */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-[var(--m-blush)] shadow-[0_40px_90px_-40px_rgba(47,36,32,.55)] lg:aspect-[5/4]">
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1, transition: reduce ? { duration: 0 } : { opacity: { duration: 1 }, scale: { duration: 6.5, ease: "easeOut" } } }}
                exit={{ opacity: 0, transition: { duration: 1 } }}
              >
                <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.28),transparent_30%,transparent_70%,rgba(0,0,0,.35))]" />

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

            {/* Key facts on the photo */}
            <div className="absolute top-5 left-5 flex flex-col gap-2.5 sm:flex-row">
              {[
                { Icon: IconUsersGroup, big: String(manor.capacity), small: "guests, seated" },
                { Icon: IconToolsKitchen3, big: "Commercial", small: "kitchen on site" },
              ].map(({ Icon, big, small }, k) => (
                <motion.div
                  key={small}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduce ? { duration: 0 } : { delay: 0.4 + k * 0.12 }}
                  className="flex items-center gap-3 rounded-2xl border border-white/25 bg-black/35 py-2.5 pr-4 pl-2.5 text-white shadow-lg backdrop-blur-md"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-white/90 text-[var(--m-plum)]">
                    <Icon aria-hidden className="size-6" stroke={1.6} />
                  </span>
                  <span>
                    <b className="block text-[1.2rem] leading-none font-bold">{big}</b>
                    <span className="text-[0.8rem] text-white/80">{small}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            Photo {i + 1} of {SLIDES.length}: {slide.alt}
          </p>

        </div>
      </div>
    </section>
  )
}
