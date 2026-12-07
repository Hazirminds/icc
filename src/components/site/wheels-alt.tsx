"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

import { wheelItems } from "@/lib/site-data"
import { format12h, hubCountdown, nextPrayer, spokenCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { useWidth } from "@/hooks/use-size"
import { cn } from "@/lib/utils"
import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Button, buttonVariants } from "@/components/ui/button"
import { WHEEL_ICONS } from "./wheel-icons"

function useNextPrayer() {
  const now = useNow()
  const next = now ? nextPrayer(now) : null
  return { next, label: next ? `Next prayer ${next.prayer.name}, adhan at ${format12h(next.prayer.adhan)}, in ${spokenCountdown(next.secondsLeft)}.` : "" }
}

/* ------------------------------------------------------------------ */
/* Wheel 2: Orbit. Magic UI Orbiting Circles around a photo hub.        */
/* ------------------------------------------------------------------ */
export function OrbitWheel() {
  const [ref, w] = useWidth<HTMLElement>()
  const [active, setActive] = useState<string | null>(null)
  const { next, label } = useNextPrayer()
  const item = wheelItems.find((i) => i.id === active)
  const bubble = Math.round(w * 0.2)
  const radius = Math.round(w * 0.37)

  return (
    <>
      <nav
        ref={ref}
        aria-label="Main menu"
        className="@container relative flex aspect-square w-full max-w-[min(100%,680px)] items-center justify-center lg:max-w-[min(100%,calc(100svh-150px),720px)] [&:focus-within_.animate-orbit]:[animation-play-state:paused] [&:hover_.animate-orbit]:[animation-play-state:paused]"
        onMouseLeave={() => setActive(null)}
      >
        <div aria-hidden className="absolute inset-[3%] rounded-full border border-line bg-white/50" />
        <div aria-hidden className="absolute inset-[9%] rounded-full border border-dashed border-[#D0D5DD]" />

        {/* Hub: photo of the item in focus, or the masjid with the next prayer */}
        <div
          aria-live="polite"
          className="relative z-0 grid aspect-square w-[34%] sm:w-[40%] place-items-center overflow-hidden rounded-full text-center text-white shadow-[0_0_0_8px_rgba(255,255,255,.8),0_24px_50px_-16px_rgba(16,24,40,.45)]"
        >
          <AnimatePresence mode="popLayout">
            <motion.span
              key={item?.id ?? "home"}
              aria-hidden
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${item?.photo ?? "/media/masjid-poster.jpg"})` }}
            />
          </AnimatePresence>
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgba(6,32,26,.55),rgba(6,32,26,.8))]" />
          <div className="relative px-[12%]">
            {item ? (
              <>
                <p className="text-[clamp(15px,3.6cqi,26px)] leading-tight font-extrabold">{item.label}</p>
                <p className="mt-1 hidden text-[13px] leading-snug opacity-85 sm:block">{item.description}</p>
              </>
            ) : (
              <>
                <p className="text-[11px] font-bold tracking-[0.08em] uppercase opacity-80">Next prayer</p>
                <p className="text-[clamp(18px,4.4cqi,32px)] leading-none font-extrabold">{next?.prayer.name ?? " "}</p>
                <p className="mt-0.5 text-sm font-semibold">{next ? format12h(next.prayer.adhan) : " "}</p>
                <p className="hidden text-xs opacity-80 sm:block">{next ? hubCountdown(next.secondsLeft) : ""}</p>
                <span className="sr-only">{label}</span>
              </>
            )}
          </div>
        </div>

        {w > 0 && (
          <OrbitingCircles radius={radius} iconSize={bubble} duration={90} path={false} className="z-10">
            {wheelItems.map((it) => {
              const Icon = WHEEL_ICONS[it.icon]
              return (
                <a
                  key={it.id}
                  href={it.href}
                  aria-label={`${it.label}. ${it.description}`}
                  onMouseEnter={() => setActive(it.id)}
                  onFocus={() => setActive(it.id)}
                  onBlur={() => setActive(null)}
                  className="group relative block size-full rounded-full outline-none"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-cover bg-center shadow-[0_10px_24px_-10px_rgba(16,24,40,.5)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:ring-primary"
                    style={{ backgroundImage: `url(${it.photo})` }}
                  />
                  <span aria-hidden className="absolute -top-1 -right-1 grid size-[36%] place-items-center rounded-full bg-white shadow-md">
                    <Icon className="size-[55%]" style={{ color: it.color }} />
                  </span>
                  <span
                    aria-hidden
                    className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 rounded-full bg-white px-2.5 py-1 text-[clamp(11px,1.9vw,14px)] font-bold whitespace-nowrap shadow-sm"
                  >
                    {it.label}
                  </span>
                </a>
              )
            })}
          </OrbitingCircles>
        )}
      </nav>
      <p className="text-[0.95rem] text-muted-foreground">Point at a circle to pause the orbit.</p>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Wheel 3: Rotary dial. Spring-rotating ring, glowing centre card.     */
/* ------------------------------------------------------------------ */
export function RotaryWheel() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(0)
  const [turn, setTurn] = useState(0) // accumulated rotation in steps, so the dial takes the short way round
  const { next } = useNextPrayer()
  const n = wheelItems.length
  const step = 360 / n
  const item = wheelItems[sel]
  const Icon = WHEEL_ICONS[item.icon]

  const select = (i: number) => {
    let d = (i - sel) % n
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    setTurn((t) => t + d)
    setSel(((i % n) + n) % n)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault()
      select(sel + 1)
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault()
      select(sel - 1)
    }
  }

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 120, damping: 18 }

  return (
    <>
      <nav aria-label="Main menu" className="relative aspect-square w-full max-w-[min(100%,680px)] lg:max-w-[min(100%,calc(100svh-170px),720px)]">
        <div aria-hidden className="absolute inset-[2%] rounded-full border border-line bg-white/60" />
        <div aria-hidden className="absolute inset-[16%] rounded-full border border-dashed border-[#D0D5DD]" />
        {/* pointer at the top */}
        <span aria-hidden className="absolute top-[0.5%] left-1/2 z-20 size-0 -translate-x-1/2 border-x-[10px] border-t-[14px] border-x-transparent border-t-primary" />

        {/* rotating ring of chips */}
        <motion.div
          role="group"
          aria-label="Choose a section. Use the arrow keys to turn the dial."
          onKeyDown={onKey}
          className="absolute inset-0"
          animate={{ rotate: -turn * step }}
          transition={spring}
        >
          {wheelItems.map((it, i) => {
            const ChipIcon = WHEEL_ICONS[it.icon]
            const on = i === sel
            const a = ((i * step - 90) * Math.PI) / 180
            const r = 41 // % of the dial
            return (
              <motion.button
                key={it.id}
                type="button"
                aria-pressed={on}
                aria-label={`${it.label}${on ? ", selected" : ""}`}
                onClick={() => select(i)}
                className="absolute flex w-[18%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 outline-none"
                style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%` }}
                animate={{ rotate: turn * step }}
                transition={spring}
              >
                <span
                  className={cn(
                    "grid aspect-square w-[62%] place-items-center rounded-full border-2 shadow-[0_8px_20px_-10px_rgba(16,24,40,.45)] transition-colors duration-300",
                    on ? "border-primary bg-primary text-white" : "border-white bg-white"
                  )}
                >
                  <ChipIcon aria-hidden className="size-[48%]" style={on ? undefined : { color: it.color }} />
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[clamp(11px,1.8vw,13.5px)] font-bold whitespace-nowrap transition-colors",
                    on ? "bg-foreground text-white" : "text-foreground"
                  )}
                >
                  {it.label}
                </span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* centre card */}
        <div className="absolute top-1/2 left-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5">
          <GlowingEffect spread={44} glow disabled={false} proximity={80} inactiveZone={0.01} borderWidth={3} />
          <div className="relative grid size-full place-items-center overflow-hidden rounded-full text-center text-white shadow-[0_24px_50px_-18px_rgba(16,24,40,.55)]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={item.id}
                aria-hidden
                initial={reduce ? false : { opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.photo})` }}
              />
            </AnimatePresence>
            <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,32,26,.35),rgba(6,32,26,.85))]" />
            <div aria-live="polite" className="relative flex flex-col items-center px-[13%]">
              {next && (
                <span className="mb-2 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur sm:text-xs">
                  Next: {next.prayer.name} {format12h(next.prayer.adhan)}
                </span>
              )}
              <Icon aria-hidden className="mb-1 size-7 text-[#9FE3CF]" />
              <p className="text-[clamp(18px,4vw,30px)] leading-tight font-extrabold tracking-[-0.02em]">{item.label}</p>
              <p className="mt-1 hidden max-w-[28ch] text-[13px] leading-snug opacity-90 sm:block">{item.description}</p>
              <a
                href={item.href}
                className={cn(buttonVariants(), "mt-3 h-10 rounded-full bg-white px-4 text-sm font-bold text-primary hover:bg-white/90")}
              >
                Open {item.label} <ArrowRight aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </nav>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon-lg" className="size-11 rounded-full bg-white" aria-label="Previous section" onClick={() => select(sel - 1)}>
          <ChevronLeft />
        </Button>
        <p className="text-[0.95rem] text-muted-foreground">Turn the dial, then open.</p>
        <Button variant="outline" size="icon-lg" className="size-11 rounded-full bg-white" aria-label="Next section" onClick={() => select(sel + 1)}>
          <ChevronRight />
        </Button>
      </div>
    </>
  )
}
