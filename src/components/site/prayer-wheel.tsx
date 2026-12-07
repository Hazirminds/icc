"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { BookOpen, CalendarDays, Clock, HeartHandshake, List, Phone, Users, CircleDot } from "lucide-react"

import { wheelItems, type WheelItem } from "@/lib/site-data"
import { format12h, formatCountdown, nextIqamah, spokenCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const ICONS: Record<WheelItem["icon"], typeof Clock> = {
  clock: Clock,
  heart: HeartHandshake,
  calendar: CalendarDays,
  book: BookOpen,
  users: Users,
  phone: Phone,
}

const SIZE = 440
const C = SIZE / 2
const R_OUTER = 212
const R_INNER = 128
const GAP_DEG = 1.6

function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  // Rounded so server and browser produce identical path strings (avoids hydration mismatch).
  const round = (n: number) => Math.round(n * 100) / 100
  return [round(C + r * Math.cos(rad)), round(C + r * Math.sin(rad))] as const
}

function segmentPath(start: number, end: number) {
  const [x1, y1] = polar(R_OUTER, start)
  const [x2, y2] = polar(R_OUTER, end)
  const [x3, y3] = polar(R_INNER, end)
  const [x4, y4] = polar(R_INNER, start)
  const large = end - start > 180 ? 1 : 0
  return `M${x1} ${y1} A${R_OUTER} ${R_OUTER} 0 ${large} 1 ${x2} ${y2} L${x3} ${y3} A${R_INNER} ${R_INNER} 0 ${large} 0 ${x4} ${y4}Z`
}

export function PrayerWheel() {
  const [asList, setAsList] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const now = useNow()
  const next = now ? nextIqamah(now) : null
  const step = 360 / wheelItems.length
  const activeItem = wheelItems.find((w) => w.id === active)

  return (
    <div className="flex w-full flex-col items-center gap-5">
      {asList ? (
        <nav aria-label="Main sections" className="w-full max-w-md">
          <ul className="divide-y divide-border overflow-hidden rounded-2xl border bg-card">
            {wheelItems.map((item) => {
              const Icon = ICONS[item.icon]
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="flex items-center gap-4 px-5 py-4 text-base outline-none transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/60"
                  >
                    <Icon aria-hidden className="size-5 text-primary" />
                    <span className="flex flex-col">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-sm text-muted-foreground">{item.description}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      ) : (
        <nav aria-label="Main sections" className="w-full max-w-[min(480px,92vw)]">
          <motion.svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="h-auto w-full overflow-visible"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <title>Main sections of the website</title>
            <circle cx={C} cy={C} r={R_OUTER + 10} className="fill-none stroke-border" strokeWidth={1} />
            {wheelItems.map((item, i) => {
              const start = i * step - step / 2 + GAP_DEG / 2
              const end = (i + 1) * step - step / 2 - GAP_DEG / 2
              const mid = (start + end) / 2
              // Icon stacked above label, both centred on the segment's middle.
              const [mx, my] = polar((R_OUTER + R_INNER) / 2, mid)
              const [tx, ty] = [mx, my - 13]
              const [ix, iy] = [mx, my + 15]
              const Icon = ICONS[item.icon]
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={`${item.label}: ${item.description}`}
                  className="group outline-none"
                  onMouseEnter={() => setActive(item.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(item.id)}
                  onBlur={() => setActive(null)}
                >
                  <path
                    d={segmentPath(start, end)}
                    className={cn(
                      "stroke-border transition-[fill] duration-500 ease-out",
                      isActive ? "fill-wheel-active" : "fill-wheel",
                      "group-focus-visible:stroke-ring group-focus-visible:[stroke-width:3]"
                    )}
                    strokeWidth={1}
                  />
                  <Icon
                    aria-hidden
                    x={tx - 11}
                    y={ty - 11}
                    width={22}
                    height={22}
                    strokeWidth={1.6}
                    className={cn("transition-colors duration-500", isActive ? "text-primary-foreground" : "text-primary")}
                  />
                  <text
                    x={ix}
                    y={iy + 4}
                    textAnchor="middle"
                    className={cn(
                      "pointer-events-none text-[15px] font-medium transition-colors duration-500",
                      isActive ? "fill-primary-foreground" : "fill-foreground"
                    )}
                  >
                    {item.label}
                  </text>
                </a>
              )
            })}

            {/* Centre: next iqamah */}
            <circle cx={C} cy={C} r={R_INNER - 10} className="fill-card stroke-border" strokeWidth={1} />
            <g aria-hidden className="pointer-events-none">
              {activeItem ? (
                <>
                  <CircleDot x={C - 9} y={C - 58} width={18} height={18} className="text-accent-foreground" />
                  <text x={C} y={C - 4} textAnchor="middle" className="fill-foreground font-heading text-[26px]">
                    {activeItem.label}
                  </text>
                  <foreignObject x={C - 90} y={C + 10} width={180} height={60}>
                    <p className="text-center text-[13px] leading-snug text-muted-foreground">{activeItem.description}</p>
                  </foreignObject>
                </>
              ) : (
                <>
                  <text x={C} y={C - 50} textAnchor="middle" className="fill-muted-foreground text-[12px] uppercase tracking-[0.18em]">
                    Next iqamah
                  </text>
                  <text x={C} y={C - 16} textAnchor="middle" className="fill-accent-foreground font-arabic text-[24px]">
                    {next?.prayer.arabic ?? ""}
                  </text>
                  <text x={C} y={C + 22} textAnchor="middle" className="fill-foreground font-heading text-[34px]">
                    {next ? format12h(next.prayer.iqamah) : "--:--"}
                  </text>
                  <text x={C} y={C + 48} textAnchor="middle" className="fill-muted-foreground text-[13px] tabular-nums">
                    {next ? `${next.prayer.name} in ${formatCountdown(next.secondsLeft)}` : ""}
                  </text>
                </>
              )}
            </g>
          </motion.svg>
        </nav>
      )}

      {/* Screen-reader version of the countdown, updated once a minute in practice */}
      <p className="sr-only" aria-live="off">
        {next ? `Next iqamah: ${next.prayer.name} at ${format12h(next.prayer.iqamah)}, in ${spokenCountdown(next.secondsLeft)}.` : ""}
      </p>

      <Button
        variant="outline"
        size="lg"
        className="h-11 rounded-full px-5 text-sm"
        aria-pressed={asList}
        onClick={() => setAsList((v) => !v)}
      >
        {asList ? <CircleDot aria-hidden /> : <List aria-hidden />}
        {asList ? "Show as a wheel" : "Show as a list"}
      </Button>
    </div>
  )
}
