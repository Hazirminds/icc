"use client"

// Home page pie menu with a photo in every slice. Each slice is a real link (keyboard and screen-reader
// friendly). The hub shows the focused or hovered topic; pages can put their own content in it (the video).

import { useEffect, useId, useRef, useState } from "react"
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
import { cn } from "@/lib/utils"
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

export const PIE_R_IN = 215
const R_OUT = 494
const GAP = 10
const CORNER = 22
const ICON = 60
const FONT = 34
const IMG = 620

export function PieMenu({ className, hub, onPick, autoFocus }: { className?: string; hub?: React.ReactNode; onPick?: () => void; autoFocus?: boolean }) {
  const [active, setActive] = useState<Topic | null>(null)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const n = topics.length
  const step = 360 / n

  // When the pie opens, move focus to its first topic for keyboard and screen reader users,
  // without scrolling the page (the home page stays on the video, at the top).
  const navRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (autoFocus) navRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true })
  }, [autoFocus])

  return (
    <nav ref={navRef} id="main-menu" aria-label="Explore the masjid" className={cn("relative aspect-square w-full", className)}>
      <svg viewBox={`0 0 ${VB} ${VB}`} className="block size-full overflow-visible drop-shadow-[0_24px_40px_rgba(0,0,0,.35)]" role="presentation">
        <defs>
          {topics.map((t, i) => (
            <clipPath key={t.id} id={`${uid}-c${i}`}>
              <path d={petalPath(i * step - step / 2, i * step + step / 2, PIE_R_IN, R_OUT, GAP, CORNER)} />
            </clipPath>
          ))}
        </defs>
        {topics.map((t, i) => {
          const a0 = i * step - step / 2
          const a1 = a0 + step
          const mid = i * step
          const d = petalPath(a0, a1, PIE_R_IN, R_OUT, GAP, CORNER)
          const [cx, cy] = pt((PIE_R_IN + R_OUT) / 2 + 8, mid)
          const [ix, iy] = pt((PIE_R_IN + R_OUT) / 2 + 30, mid)
          const [dx, dy] = dir(mid, 12)
          const lines = t.label.split("\n")
          const Glyph = ICONS[t.icon]
          return (
            <Link
              key={t.id}
              href={t.href}
              className="group cursor-pointer outline-none"
              aria-label={`${t.label.replace("\n", " ")}: ${t.description}`}
              onClick={onPick}
              onMouseEnter={() => setActive(t)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(t)}
              onBlur={() => setActive(null)}
            >
              <g className="transition-transform duration-300 ease-out group-hover:[transform:translate(var(--dx),var(--dy))] group-focus-visible:[transform:translate(var(--dx),var(--dy))] motion-reduce:transition-none" style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as React.CSSProperties}>
                <g clipPath={`url(#${uid}-c${i})`}>
                  <image href={t.photo} x={ix - IMG / 2} y={iy - IMG / 2} width={IMG} height={IMG} preserveAspectRatio="xMidYMid slice" className="transition-transform duration-500 group-hover:scale-[1.06]" style={{ transformOrigin: `${ix}px ${iy}px` }} />
                  <path d={d} className="fill-black/20 transition-colors duration-300 group-hover:fill-[var(--primary)]/55 group-focus-visible:fill-[var(--primary)]/55" />
                </g>
                <path d={d} className="fill-none stroke-white/70 stroke-[3] group-focus-visible:stroke-white group-focus-visible:stroke-[8]" />
                <Glyph x={cx - ICON / 2} y={cy - ICON / 2 - (lines.length === 2 ? 36 : 24)} width={ICON} height={ICON} stroke={1.7} className="text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.7)]" aria-hidden />
                <text x={cx} y={cy + (lines.length === 2 ? 30 : 42)} textAnchor="middle" className="fill-white font-bold" style={{ fontSize: FONT, paintOrder: "stroke", stroke: "rgba(0,0,0,.6)", strokeWidth: 5 }}>
                  {lines.map((l, k) => (
                    <tspan key={k} x={cx} dy={k === 0 ? 0 : FONT * 1.1}>
                      {l}
                    </tspan>
                  ))}
                </text>
              </g>
            </Link>
          )
        })}
        {!hub && <circle cx={C} cy={C} r={PIE_R_IN - 16} className="fill-night/90" />}
      </svg>

      {/* Hub */}
      <div className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full" style={{ width: `${((PIE_R_IN - 16) * 2 * 100) / VB}%` }}>
        {hub}
        <div aria-hidden className={cn("pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[10%] text-center text-white transition-opacity", hub && "opacity-0", hub && active && "opacity-100")}>
          {active ? (
            <span className={cn("flex flex-col items-center", hub && "rounded-full bg-black/55 p-3")}>
              <span className="text-[clamp(14px,2.6vw,22px)] leading-tight font-extrabold tracking-[-0.02em]">{active.label.replace("\n", " ")}</span>
              <span className="mt-1 text-[clamp(10px,1.6vw,13px)] leading-snug text-white/80">{active.description}</span>
            </span>
          ) : (
            <>
              <span className="text-[clamp(15px,3vw,24px)] leading-tight font-extrabold tracking-[-0.02em]">Explore the masjid</span>
              <span className="mt-1 text-[clamp(10px,1.6vw,13px)] text-white/70">Choose a topic</span>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
