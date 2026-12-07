"use client"

import { useId, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, BookOpen, CalendarDays, ChevronRight, Clock, HandCoins, LayoutGrid, Phone, PieChart, Users } from "lucide-react"

import { wheelItems, type WheelItem } from "@/lib/site-data"
import { format12h, hubCountdown, nextPrayer, spokenCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"
import { C, VB, dir, petalPath, pt } from "./wheel-geometry"

export const WHEEL_ICONS: Record<WheelItem["icon"], typeof Clock> = {
  clock: Clock,
  heart: HandCoins,
  calendar: CalendarDays,
  book: BookOpen,
  users: Users,
  phone: Phone,
}

const R_IN = 150
const R_OUT = 452
const GAP = 16
const CORNER = 26
const IMG = 520

export function PhotoWheel() {
  const [view, setView] = useState<"wheel" | "list">("wheel")
  return (
    <div id="main-menu" className="flex w-full min-w-0 flex-col items-center gap-4 scroll-mt-6">
      <div role="group" aria-label="Menu view" className="inline-flex gap-1 rounded-2xl border bg-card p-1 shadow-xs">
        {(
          [
            { v: "wheel", label: "Wheel", Icon: PieChart },
            { v: "list", label: "List", Icon: LayoutGrid },
          ] as const
        ).map(({ v, label, Icon }) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-[0.92rem] font-semibold transition-colors",
              view === v ? "bg-foreground text-white" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon aria-hidden className="size-[18px]" />
            {label}
          </button>
        ))}
      </div>
      {view === "wheel" ? <Wheel /> : <MenuList />}
    </div>
  )
}

function Wheel() {
  const [active, setActive] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const now = useNow()
  const next = now ? nextPrayer(now) : null
  const step = 360 / wheelItems.length
  const activeItem = wheelItems.find((w) => w.id === active) ?? null

  return (
    <>
      <nav
        aria-label="Main menu"
        className="@container relative aspect-square w-full max-w-[min(100%,680px)] lg:max-w-[min(100%,calc(100svh-150px),760px)]"
        onMouseLeave={() => setActive(null)}
      >
        <svg viewBox={`0 0 ${VB} ${VB}`} className="block size-full overflow-visible" role="presentation">
          <defs>
            {wheelItems.map((item, i) => {
              const a0 = i * step - step / 2
              return (
                <clipPath key={item.id} id={`${uid}-clip-${i}`}>
                  <path d={petalPath(a0, a0 + step, R_IN, R_OUT, GAP, CORNER)} />
                </clipPath>
              )
            })}
          </defs>

          <circle cx={C} cy={C} r={R_OUT + 34} className="fill-white/60 stroke-line" strokeWidth={1.5} />
          <circle
            cx={C}
            cy={C}
            r={R_OUT + 18}
            fill="none"
            stroke="#D0D5DD"
            strokeWidth={1.5}
            strokeDasharray="1 7"
            strokeLinecap="round"
          />

          {wheelItems.map((item, i) => {
            const a0 = i * step - step / 2
            const mid = a0 + step / 2
            const d = petalPath(a0, a0 + step, R_IN, R_OUT, GAP, CORNER)
            const [cx, cy] = pt((R_IN + R_OUT) / 2 + 10, mid)
            const [ix, iy] = pt((R_IN + R_OUT) / 2 + 22, mid)
            const [tx, ty] = dir(mid, 14)
            const Icon = WHEEL_ICONS[item.icon]
            const on = active === item.id
            return (
              <motion.a
                key={item.id}
                href={item.href}
                aria-label={`${item.label}. ${item.description}`}
                className="group cursor-pointer outline-none"
                style={{ transformBox: "view-box", transformOrigin: `${C}px ${C}px` }}
                initial={reduce ? false : { opacity: 0, scale: 0.86, rotate: -8 }}
                animate={{ opacity: active && !on ? 0.62 : 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: reduce ? 0 : 0.08 * i, ease: [0.2, 0.9, 0.25, 1] }}
                onMouseEnter={() => setActive(item.id)}
                onFocus={() => setActive(item.id)}
                onBlur={() => setActive(null)}
              >
                <motion.g
                  animate={on ? { x: tx, y: ty } : { x: 0, y: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <g clipPath={`url(#${uid}-clip-${i})`}>
                    <image
                      href={item.photo}
                      x={cx - IMG / 2}
                      y={cy - IMG / 2}
                      width={IMG}
                      height={IMG}
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <path d={d} fill="#0C111D" className="transition-opacity duration-300" opacity={on ? 0.12 : 0.4} />
                  </g>
                  {/* focus ring */}
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--ring)"
                    strokeWidth={8}
                    className="opacity-0 group-focus-visible:opacity-100"
                  />
                  <g className="[transform-box:fill-box] origin-bottom @max-[520px]:-translate-y-[6px] @max-[520px]:scale-[1.25]">
                    <circle cx={ix} cy={iy - 46} r={30} fill="#fff" />
                    <Icon x={ix - 17} y={iy - 63} width={34} height={34} color={item.color} strokeWidth={1.9} aria-hidden />
                  </g>
                  <text
                    x={ix}
                    y={iy + 18}
                    textAnchor="middle"
                    className="pointer-events-none fill-white text-[34px] font-bold tracking-[-0.01em] @max-[520px]:text-[42px]"
                    style={{ paintOrder: "stroke", stroke: "rgba(12,17,29,.35)", strokeWidth: 4 }}
                  >
                    {item.label}
                  </text>
                </motion.g>
              </motion.a>
            )
          })}
        </svg>

        {/* Hub */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute top-1/2 left-1/2 grid aspect-square w-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-center shadow-[0_0_0_10px_rgba(255,255,255,.55),0_18px_40px_-10px_rgba(16,24,40,.22)]"
        >
          <div className={cn("col-start-1 row-start-1 px-[8%] transition-all duration-300", activeItem && "scale-95 opacity-0")}>
            <p className="text-[clamp(8.5px,2.1cqi,13px)] font-bold tracking-[0.08em] text-soft uppercase">Next prayer</p>
            <p className="my-[0.08em] text-[clamp(17px,5.2cqi,34px)] leading-[1.02] font-extrabold tracking-[-0.02em]">
              {next?.prayer.name ?? " "}
            </p>
            <p className="text-[clamp(12px,2.9cqi,18px)] font-semibold">{next ? format12h(next.prayer.adhan) : " "}</p>
            <p className="hidden text-[clamp(10px,2.2cqi,14px)] text-soft @[470px]:block">
              {next ? hubCountdown(next.secondsLeft) : " "}
            </p>
            <span className="sr-only">
              {next ? `Next prayer ${next.prayer.name}, adhan at ${format12h(next.prayer.adhan)}, in ${spokenCountdown(next.secondsLeft)}.` : ""}
            </span>
          </div>
          <div
            aria-hidden
            className={cn(
              "col-start-1 row-start-1 px-[9%] transition-all duration-300",
              activeItem ? "opacity-100" : "scale-95 opacity-0"
            )}
          >
            <p className="text-[clamp(14px,3.9cqi,26px)] leading-[1.08] font-extrabold tracking-[-0.02em]">{activeItem?.label}</p>
            <p className="mt-[0.35em] hidden text-[clamp(10px,2.1cqi,13.5px)] leading-[1.3] text-soft @[470px]:block">
              {activeItem?.description}
            </p>
            <p className="mt-[0.5em] inline-flex items-center gap-1 text-[clamp(10px,2.1cqi,13px)] font-bold text-primary">
              Open <ArrowRight className="size-[1.1em]" />
            </p>
          </div>
        </div>
      </nav>
      <p className="text-[0.95rem] text-muted-foreground">Tap a picture to open it.</p>
    </>
  )
}

/** List view: same six destinations as photo cards. Focus-blur interaction adapted from Aceternity "Focus Cards". */
function MenuList() {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <nav aria-label="Main menu" className="w-full">
      <ul className="grid grid-cols-1 gap-4 min-[481px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
        {wheelItems.map((item, i) => {
          const Icon = WHEEL_ICONS[item.icon]
          return (
            <li key={item.id} className="flex">
              <a
                href={item.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "group relative grid flex-1 overflow-hidden rounded-[18px] border bg-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#B9C6C0]",
                  "grid-cols-[120px_1fr] items-center min-[481px]:grid-cols-1 min-[481px]:grid-rows-[auto_1fr] min-[481px]:items-stretch",
                  hovered !== null && hovered !== i && "scale-[0.98] opacity-80 blur-[1.5px]"
                )}
              >
                <span
                  aria-hidden
                  className="block h-full min-h-[92px] bg-cover bg-center min-[481px]:aspect-[4/3] min-[481px]:h-auto"
                  style={{ backgroundImage: `url(${item.photo})` }}
                />
                <span className="absolute top-2 left-2 grid size-9 place-items-center rounded-xl bg-white shadow-md min-[481px]:top-3.5 min-[481px]:left-3.5 min-[481px]:size-[46px]">
                  <Icon aria-hidden className="size-5 min-[481px]:size-6" style={{ color: item.color }} />
                </span>
                <span className="block py-3 pr-10 pl-3.5 min-[481px]:min-h-24 min-[481px]:px-[18px] min-[481px]:pt-4 min-[481px]:pb-[18px]">
                  <b className="block text-[1.05rem] min-[481px]:text-[1.15rem]">{item.label}</b>
                  <small className="mt-0.5 line-clamp-2 block text-[0.9rem] leading-snug text-muted-foreground">
                    {item.description}
                  </small>
                </span>
                <ChevronRight
                  aria-hidden
                  className="absolute top-1/2 right-3 size-[18px] -translate-y-1/2 text-soft transition-transform group-hover:translate-x-0.5 min-[481px]:top-auto min-[481px]:bottom-5 min-[481px]:translate-y-0"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
