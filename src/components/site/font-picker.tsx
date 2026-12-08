"use client"

// Review settings for the team: a vertical "Review" tab on the left edge of every page, with the font
// options and the text size control.
// The choice is kept on this device and can be shared with ?font=. Remove before launch.

import { useEffect, useState } from "react"
import { IconCheck, IconTypography } from "@tabler/icons-react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { TextSizeButton } from "./site-header"

export const FONTS = [
  { id: "icc", name: "ICC website fonts", note: "Roboto Slab and Cinzel Decorative, as on carymasjid.org (default)", sample: "var(--font-cinzel)" },
  { id: "jakarta", name: "Plus Jakarta Sans", note: "The earlier design", sample: "var(--font-jakarta)" },
  { id: "inter", name: "Inter", note: "Clean and very readable", sample: "var(--font-inter)" },
  { id: "manrope", name: "Manrope", note: "Modern and friendly", sample: "var(--font-manrope)" },
  { id: "outfit", name: "Outfit", note: "Rounded and warm", sample: "var(--font-outfit)" },
] as const

const apply = (id: string) => {
  if (id === "icc") delete document.documentElement.dataset.font
  else document.documentElement.dataset.font = id
}

export function FontPicker() {
  const [font, setFont] = useState<string>("icc")

  useEffect(() => {
    // Keep the saved text size on every page (the control itself sits in this panel).
    try {
      const saved = Number(localStorage.getItem("icc-text-scale") ?? 0)
      if (saved > 0) document.documentElement.style.setProperty("--text-scale", String([1, 1.15, 1.3][saved] ?? 1))
    } catch {}
    let id = new URLSearchParams(window.location.search).get("font")
    try {
      id = id ?? localStorage.getItem("icc-font-v2")
    } catch {}
    if (id && FONTS.some((f) => f.id === id)) {
      apply(id)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync the saved choice once on mount
      setFont(id)
    }
  }, [])

  const choose = (id: string) => {
    setFont(id)
    apply(id)
    try {
      localStorage.setItem("icc-font-v2", id)
    } catch {}
  }

  return (
    <Popover>
      <PopoverTrigger
        aria-label="Review settings: font and text size"
        className="fixed top-1/2 left-0 z-[45] flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-r-2xl border border-l-0 border-black/10 bg-white px-2.5 py-4 text-foreground shadow-[8px_8px_24px_-12px_rgba(16,24,40,.45)] transition-[padding] hover:pl-3.5 max-sm:hidden"
      >
        <IconTypography aria-hidden className="size-[18px]" stroke={1.8} />
        <span className="text-[0.82rem] font-semibold [writing-mode:vertical-rl] max-sm:text-[0.75rem]">Review</span>
      </PopoverTrigger>
      <PopoverContent side="right" align="center" className="w-[300px] p-2">
        <p className="px-2 pt-1 pb-2 text-[0.85rem] font-semibold text-muted-foreground">Font for review</p>
        <ul className="flex flex-col gap-1">
          {FONTS.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                aria-pressed={font === f.id}
                onClick={() => choose(f.id)}
                className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-muted", font === f.id && "bg-accent")}
              >
                <span className="text-[1.6rem] leading-none font-bold" style={{ fontFamily: f.sample }} aria-hidden>
                  Aa
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{f.name}</span>
                  <span className="block text-[0.8rem] text-muted-foreground">{f.note}</span>
                </span>
                {font === f.id && <IconCheck aria-hidden className="size-4 text-primary" />}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between gap-3 border-t px-2 pt-3 pb-1">
          <span>
            <span className="block text-[0.85rem] font-semibold">Text size</span>
            <span className="block text-[0.8rem] text-muted-foreground">Tap to cycle: normal, large, larger</span>
          </span>
          <TextSizeButton />
        </div>
      </PopoverContent>
    </Popover>
  )
}
