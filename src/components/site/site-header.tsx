"use client"

// Header, adapted from Aceternity UI "Resizable Navbar". It keeps one size as you scroll (it gains a
// blurred white background instead of shrinking), which stops flicker and keeps every link on one line.

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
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

function Logo() {
  return (
    <Link href="/" className="relative z-20 flex shrink-0 items-center rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/icc-logo.webp" alt={site.name} className="h-[60px] w-auto" />
    </Link>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const path = usePathname()

  // The bar keeps the same size when you scroll (only its background changes), so the page never
  // jumps and the header can't flicker. A small gap between the two thresholds avoids toggling at the edge.
  useEffect(() => {
    const onScroll = () => setScrolled((was) => (was ? window.scrollY > 8 : window.scrollY > 24))
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const donate = (
    <Link href="/donate" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-[0.92rem] font-semibold whitespace-nowrap text-white transition-transform hover:-translate-y-0.5">
      <HandCoins aria-hidden className="size-[18px]" /> Donate
    </Link>
  )

  return (
    <div
      className={cn(
        "sticky inset-x-0 top-0 z-50 h-[84px] w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "border-black/5 bg-white/90 shadow-[0_8px_24px_-18px_rgba(16,24,40,.45)] backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      {/* Desktop: logo, the same topics as the pie menu, Donate */}
      <nav aria-label="Primary" className="mx-auto hidden h-full max-w-[1800px] items-center justify-between gap-4 px-[clamp(16px,2.4vw,48px)] min-[1360px]:flex">
        <Logo />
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
        {donate}
      </nav>

      {/* Phones, tablets and small laptops: logo, Donate and a menu button */}
      <nav aria-label="Primary" className="relative mx-auto flex h-full items-center justify-between gap-2 px-4 min-[1360px]:hidden">
        <Logo />
        <div className="flex items-center gap-2">
          <span className="max-sm:hidden">{donate}</span>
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
        <AnimatePresence>
          {menu && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="absolute inset-x-3 top-full z-50 mt-1 flex max-h-[calc(100svh-100px)] flex-col gap-1 overflow-y-auto rounded-3xl border bg-white p-3 shadow-xl"
            >
              {NAV.map((item) => (
                <Link key={item.link} href={item.link} onClick={() => setMenu(false)} aria-current={isCurrent(path, item.link) ? "page" : undefined} className={cn("rounded-2xl px-4 py-3 text-[1.02rem] font-semibold", isCurrent(path, item.link) ? "bg-primary text-white" : "hover:bg-muted")}>
                  {item.name}
                </Link>
              ))}
              <div className="mt-1 px-1 sm:hidden">{donate}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  )
}

/** Text size control. It lives in the review panel (font-picker.tsx), not the header. */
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
