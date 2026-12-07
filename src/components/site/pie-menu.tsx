"use client"

// Home page pie menu. Each slice is a real link (keyboard and screen-reader friendly); the hub shows the
// focused or hovered topic, or the next prayer. Geometry: rounded annular sectors from wheel-geometry.

import { useState } from "react"
import Link from "next/link"
import {
  IconBuildingCommunity,
  IconCalendarEvent,
  IconClockHour4,
  IconHeartHandshake,
  IconBook2,
  IconUsersGroup,
  IconConfetti,
  IconDoorEnter,
  type Icon,
} from "@tabler/icons-react"

import { topics, type Topic } from "@/lib/topics"
import { format12h, nextPrayer } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { C, VB, dir, petalPath, pt } from "./wheel-geometry"

const ICONS: Record<Topic["icon"], Icon> = {
  clock: IconClockHour4,
  calendar: IconCalendarEvent,
  heart: IconHeartHandshake,
  book: IconBook2,
  youth: IconUsersGroup,
  hall: IconConfetti,
  visit: IconDoorEnter,
  volunteer: IconBuildingCommunity,
}

const R_IN = 205
const R_OUT = 492
const GAP = 12
const CORNER = 22
const ICON = 66
const FONT = 33

export function PieMenu() {
  const [active, setActive] = useState<Topic | null>(null)
  const now = useNow(30_000)
  const next = now ? nextPrayer(now) : null
  const n = topics.length
  const step = 360 / n

  return (
    <nav id="main-menu" aria-label="Explore the masjid" className="relative mx-auto aspect-square w-full max-w-[640px] scroll-mt-24">
      <svg viewBox={`0 0 ${VB} ${VB}`} className="block size-full overflow-visible" role="presentation">
        {topics.map((t, i) => {
          const a0 = i * step - step / 2
          const a1 = a0 + step
          const mid = i * step
          const [cx, cy] = pt((R_IN + R_OUT) / 2 + 6, mid)
          const [dx, dy] = dir(mid, 10)
          const lines = t.label.split("\n")
          const Glyph = ICONS[t.icon]
          const internal = t.href.startsWith("/")
          const body = (
            <g className="transition-transform duration-300 ease-out group-hover:[transform:translate(var(--dx),var(--dy))] group-focus-visible:[transform:translate(var(--dx),var(--dy))] motion-reduce:transition-none" style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as React.CSSProperties}>
              <path
                d={petalPath(a0, a1, R_IN, R_OUT, GAP, CORNER)}
                className="fill-white stroke-[#dfe5e3] stroke-[2] transition-colors duration-200 group-hover:fill-primary group-focus-visible:fill-primary group-focus-visible:stroke-[#0b0f0d] group-focus-visible:stroke-[5]"
              />
              <Glyph x={cx - ICON / 2} y={cy - ICON / 2 - (lines.length === 2 ? 34 : 22)} width={ICON} height={ICON} stroke={1.6} className="text-primary transition-colors group-hover:text-white group-focus-visible:text-white" aria-hidden />
              <text x={cx} y={cy + (lines.length === 2 ? 30 : 42)} textAnchor="middle" className="fill-foreground font-bold transition-colors group-hover:fill-white group-focus-visible:fill-white" style={{ fontSize: FONT }}>
                {lines.map((l, k) => (
                  <tspan key={k} x={cx} dy={k === 0 ? 0 : FONT * 1.1}>
                    {l}
                  </tspan>
                ))}
              </text>
            </g>
          )
          const common = {
            className: "group cursor-pointer outline-none",
            "aria-label": `${t.label.replace("\n", " ")}: ${t.description}`,
            onMouseEnter: () => setActive(t),
            onMouseLeave: () => setActive(null),
            onFocus: () => setActive(t),
            onBlur: () => setActive(null),
          }
          return internal ? (
            <Link key={t.id} href={t.href} {...common}>
              {body}
            </Link>
          ) : (
            <a key={t.id} href={t.href} {...common}>
              {body}
            </a>
          )
        })}
        <circle cx={C} cy={C} r={R_IN - 18} className="fill-night" />
      </svg>

      {/* Hub */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 flex aspect-square w-[37%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full px-[4%] text-center text-white">
        {active ? (
          <>
            <span className="text-[clamp(15px,3.2vw,22px)] leading-tight font-extrabold tracking-[-0.02em]">{active.label.replace("\n", " ")}</span>
            <span className="mt-1 text-[clamp(10px,1.9vw,13px)] leading-snug text-white/75">{active.description}</span>
          </>
        ) : next ? (
          <>
            <span className="text-[clamp(10px,1.9vw,13px)] font-semibold text-[#9fe3cf]">Next prayer</span>
            <span className="text-[clamp(18px,4.2vw,30px)] leading-tight font-extrabold tracking-[-0.02em]">{next.prayer.name}</span>
            <span className="text-[clamp(11px,2.2vw,15px)] text-white/80">Adhan {format12h(next.prayer.adhan)}</span>
          </>
        ) : (
          <span className="text-[clamp(14px,3vw,20px)] font-bold">Explore</span>
        )}
      </div>
    </nav>
  )
}
