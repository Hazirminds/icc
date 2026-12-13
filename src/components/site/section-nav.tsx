"use client"

// "On this page" links. The section in view is highlighted as a solid green pill.

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

export function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)
        if (seen[0]) setActive(seen[0].target.id)
      },
      { rootMargin: "-30% 0px -55% 0px" },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [sections])

  return (
    <nav aria-label="On this page">
      <ul className="flex gap-1.5 overflow-x-auto rounded-full border bg-white/95 p-1.5 shadow-[0_8px_24px_-16px_rgba(16,24,40,.35)] backdrop-blur-md [scrollbar-width:none] sm:w-fit">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              onClick={() => setActive(s.id)}
              aria-current={active === s.id ? "location" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-full px-4 text-[0.95rem] font-semibold transition-colors",
                active === s.id ? "bg-primary text-white shadow-[0_6px_16px_-8px_color-mix(in_srgb,var(--primary)_70%,transparent)]" : "text-[#3d4a47] hover:bg-muted hover:text-foreground",
              )}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
