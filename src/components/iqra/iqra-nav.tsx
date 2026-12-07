"use client"

// Iqra Academy section navigation: shadcn-style pill links with a sliding indicator (Motion layoutId).

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"

import { iqra } from "@/lib/iqra-data"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/iqra-academy", label: "Overview" },
  { href: "/iqra-academy/sunday-school", label: "Sunday school" },
  { href: "/iqra-academy/full-time-school", label: "Full-time school" },
  { href: "/iqra-academy/full-time-school#careers", label: "Careers" },
]

export function IqraNav() {
  const path = usePathname()
  return (
    <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-[clamp(16px,3.2vw,56px)] pt-4">
      <Link href="/iqra-academy" className="flex items-center gap-3">
        <Image src={iqra.logo} alt="" width={48} height={48} className="size-12 rounded-xl bg-white p-1 shadow-xs" />
        <span className="leading-tight">
          <b className="block text-[1.1rem] font-extrabold tracking-[-0.02em] text-primary">Iqra Academy</b>
          <span className="text-[0.82rem] text-muted-foreground">at the Islamic Center of Cary</span>
        </span>
      </Link>
      <nav aria-label="Iqra Academy" className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none]">
        <ul className="flex gap-1 rounded-full border border-[var(--sand-line)] bg-white p-1">
          {LINKS.map((l) => {
            const active = !l.href.includes("#") && path === l.href
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("relative block rounded-full px-4 py-2 text-[0.92rem] font-semibold whitespace-nowrap transition-colors", active ? "text-white" : "text-[var(--i-ink)]/75 hover:text-[var(--i-ink)]")}
                >
                  {active && <motion.span layoutId="iqra-nav" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{l.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
