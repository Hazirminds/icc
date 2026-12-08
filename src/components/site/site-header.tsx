"use client"

// Header adapted from Aceternity UI "Resizable Navbar": full width at the top of the page,
// it shrinks into a floating blurred pill as you scroll. ICC changes: real links, logo,
// accessible menu toggle, text-size control and Donate button.

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { HandCoins, Menu, Type, X } from "lucide-react"

import { site } from "@/lib/site-data"
import { isCurrent, masjidPages, menuLabel, topics } from "@/lib/topics"
import { cn } from "@/lib/utils"

const SCALES = [1, 1.15, 1.3]
// Same names and order as the home page pie menu. Donate is the green button on the right.
const NAV = [
  ...topics.filter((t) => t.id !== "donate").map((t) => ({ name: menuLabel(t), link: t.href })),
  ...masjidPages.map((m) => ({ name: m.label, link: m.href })),
]

const pillShadow =
  "0 0 24px rgba(34,42,53,.06), 0 1px 1px rgba(0,0,0,.05), 0 0 0 1px rgba(34,42,53,.04), 0 0 4px rgba(34,42,53,.08), 0 16px 68px rgba(47,48,55,.05)"

function useTextScale() {
  const [scale, setScale] = useState(0)
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("icc-text-scale") ?? 0)
      if (saved > 0 && saved < SCALES.length) {
        document.documentElement.style.setProperty("--text-scale", String(SCALES[saved]))
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync from storage once on mount
        setScale(saved)
      }
    } catch {}
  }, [])
  const cycle = () => {
    const next = (scale + 1) % SCALES.length
    setScale(next)
    document.documentElement.style.setProperty("--text-scale", String(SCALES[next]))
    try {
      localStorage.setItem("icc-text-scale", String(next))
    } catch {}
  }
  return { scale, cycle }
}

function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link href="/" className="relative z-20 flex min-w-0 items-center gap-3 rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/icc-logo.webp" alt="" className={cn("w-auto transition-all duration-300", compact ? "h-10" : "h-14 md:h-16")} />
      <span className={cn("min-w-0", compact ? "hidden min-[1400px]:block" : "hidden sm:block")}>
        <b className="block text-[1.02rem] leading-tight font-bold whitespace-nowrap">{site.name}</b>
        {!compact && <small className="block text-[0.8rem] whitespace-nowrap text-muted-foreground">Cary, North Carolina</small>}
      </span>
      <span className="sr-only sm:hidden">{site.name}</span>
    </Link>
  )
}

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [floating, setFloating] = useState(false)
  const [menu, setMenu] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const { scale, cycle } = useTextScale()
  const path = usePathname()
  useMotionValueEvent(scrollY, "change", (y) => setFloating(y > 100))

  const textBtn = (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Text size: ${["normal", "large", "larger"][scale]}. Change text size`}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border bg-white px-3 text-[0.9rem] font-semibold"
    >
      <Type aria-hidden className="size-[18px]" />
      <span aria-hidden className="text-xs text-soft">{["A", "A+", "A++"][scale]}</span>
    </button>
  )
  const donate = (
    <Link href="/donate" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-4 text-[0.92rem] font-semibold text-white transition-transform hover:-translate-y-0.5">
      <HandCoins aria-hidden className="size-[18px]" /> Donate
    </Link>
  )

  return (
    <div className="sticky inset-x-0 top-0 z-50 w-full pt-2">
      {/* Desktop */}
      <motion.nav
        aria-label="Primary"
        animate={{
          width: floating ? "min(1120px, 92%)" : "100%",
          y: floating ? 10 : 0,
          boxShadow: floating ? pillShadow : "none",
          backdropFilter: floating ? "blur(12px)" : "none",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 40 }}
        className={cn(
          "relative mx-auto hidden max-w-[1800px] items-center justify-between gap-4 rounded-full px-[clamp(16px,2.4vw,48px)] py-2 xl:flex",
          floating && "bg-white/85 px-4"
        )}
      >
        <Logo compact />
        <ul onMouseLeave={() => setHovered(null)} className="flex min-w-0 items-center gap-0.5 text-[0.92rem] font-medium">
          {NAV.map((item, i) => {
            const active = isCurrent(path, item.link)
            return (
              <li key={item.link}>
                <Link
                  href={item.link}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  aria-current={active ? "page" : undefined}
                  className={cn("relative block rounded-full px-3 py-2 whitespace-nowrap 2xl:px-4", active ? "bg-primary font-semibold text-white" : "text-foreground/75 hover:text-foreground")}
                >
                  {hovered === i && !active && <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-muted" />}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="relative z-20 flex items-center gap-2">
          {textBtn}
          {donate}
        </div>
      </motion.nav>

      {/* Mobile */}
      <motion.nav
        aria-label="Primary"
        animate={{ width: floating ? "94%" : "100%", y: floating ? 8 : 0, boxShadow: floating ? pillShadow : "none" }}
        transition={{ type: "spring", stiffness: 200, damping: 40 }}
        className={cn("relative mx-auto flex flex-col rounded-3xl px-4 py-1.5 xl:hidden", floating && "bg-white/90 backdrop-blur-md")}
      >
        <div className="flex items-center justify-between gap-2">
          <Logo compact={floating} />
          <div className="flex items-center gap-1.5">
            {textBtn}
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu((m) => !m)}
              className="grid size-11 place-items-center rounded-full border bg-white"
            >
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="absolute inset-x-0 top-full z-50 mt-2 flex flex-col gap-1 rounded-3xl border bg-white p-3 shadow-xl"
            >
              {NAV.map((item) => (
                <Link key={item.link} href={item.link} onClick={() => setMenu(false)} aria-current={isCurrent(path, item.link) ? "page" : undefined} className={cn("rounded-2xl px-4 py-3 text-[1.02rem] font-semibold", isCurrent(path, item.link) ? "bg-primary text-white" : "hover:bg-muted")}>
                  {item.name}
                </Link>
              ))}
              <div className="mt-1 px-1">{donate}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  )
}

/** The header's text-size control on its own, for pages without the header (the home page). */
export function TextSizeButton({ className }: { className?: string }) {
  const { scale, cycle } = useTextScale()
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Text size: ${["normal", "large", "larger"][scale]}. Change text size`}
      className={cn("inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border bg-white px-3 text-[0.9rem] font-semibold", className)}
    >
      <Type aria-hidden className="size-[18px]" />
      <span aria-hidden className="text-xs text-soft">{["A", "A+", "A++"][scale]}</span>
    </button>
  )
}
