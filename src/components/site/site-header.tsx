"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { HandCoins, Type } from "lucide-react"

import { site } from "@/lib/site-data"

const SCALES = [1, 1.15, 1.3]

export function SiteHeader() {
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

  return (
    <header className="mx-auto flex max-w-[1800px] items-center gap-3 px-[clamp(16px,3.2vw,56px)] py-3.5">
      <Link href="/" className="flex min-w-0 items-center gap-3 rounded-xl no-underline">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/icc-logo.webp" alt="" className="h-14 w-auto md:h-16" />
        <span className="hidden min-w-0 sm:block">
          <b className="block text-[1.02rem] leading-tight font-bold whitespace-nowrap">{site.name}</b>
          <small className="block text-[0.8rem] whitespace-nowrap text-muted-foreground">Cary, North Carolina</small>
        </span>
        <span className="sr-only sm:hidden">{site.name}</span>
      </Link>
      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/events"
          className="inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 text-[0.94rem] font-semibold transition-colors hover:bg-white sm:px-4"
        >
          Events
        </Link>
        <button
          type="button"
          onClick={cycle}
          aria-label={`Text size: ${["normal", "large", "larger"][scale]}. Change text size`}
          className="inline-flex min-h-[46px] min-w-[46px] items-center justify-center gap-2 rounded-xl border bg-white px-3 text-[0.94rem] font-semibold shadow-xs transition-transform hover:-translate-y-px sm:px-4"
        >
          <Type aria-hidden className="size-5" />
          <span className="hidden sm:inline">Text size</span>
          <span aria-hidden className="text-xs text-soft">{["A", "A+", "A++"][scale]}</span>
        </button>
        <a
          href="#donate"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[0.94rem] font-semibold text-white shadow-xs transition-transform hover:-translate-y-px"
        >
          <HandCoins aria-hidden className="size-5" /> Donate
        </a>
      </div>
    </header>
  )
}
