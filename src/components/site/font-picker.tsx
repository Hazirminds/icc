"use client"

// Review settings for the team: a vertical "Review" tab on the left edge of every page, with the
// design switch (plain, as before the design pass, or the new design), the font options and the
// text size control. Choices are kept on this device and can be shared with ?look=plain and ?font=.
// Remove before launch.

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

const LOOKS = [
  { id: "new", name: "New design", note: "Soft light, card glow, photo and motion details" },
  { id: "plain", name: "Plain", note: "The site before the design pass, for comparison" },
] as const

const ACCENTS = [
  { id: "green", name: "Masjid green", note: "The current colour", swatch: "#0b6b58" },
  { id: "prayer-blue", name: "Prayer blue", note: "From the prayer times panel on carymasjid.org", swatch: "#3a6e9f" },
  { id: "rug-teal", name: "Rug teal", note: "The main musalla carpet", swatch: "#0e7183" },
  { id: "rug-teal-light", name: "Rug teal, light", note: "A brighter carpet teal", swatch: "#127c8f" },
  { id: "rug-sea", name: "Rug teal, sea", note: "A greener carpet teal", swatch: "#0b6f7a" },
  { id: "rug-teal-deep", name: "Rug teal, deep", note: "The carpet in shadow", swatch: "#0a5c6b" },
  { id: "rug-teal-dark", name: "Rug teal, dark", note: "The darkest carpet tone", swatch: "#084f5c" },
  { id: "mihrab-blue", name: "Mihrab blue", note: "The mihrab tiles", swatch: "#27507a" },
  { id: "brick", name: "Brick red", note: "The masjid's front", swatch: "#9a3f31" },
] as const

const applyAccent = (id: string) => {
  if (id === "green") delete document.documentElement.dataset.accent
  else document.documentElement.dataset.accent = id
}

const applyLook = (id: string) => {
  if (id === "plain") document.documentElement.dataset.look = "plain"
  else delete document.documentElement.dataset.look
}

const apply = (id: string) => {
  if (id === "icc") delete document.documentElement.dataset.font
  else document.documentElement.dataset.font = id
}

export function FontPicker() {
  const [font, setFont] = useState<string>("icc")
  const [look, setLook] = useState<string>("new")
  const [accent, setAccent] = useState<string>("green")

  useEffect(() => {
    // Keep the saved text size on every page (the control itself sits in this panel).
    try {
      const saved = Number(localStorage.getItem("icc-text-scale") ?? 0)
      if (saved > 0) document.documentElement.style.setProperty("--text-scale", String([1, 1.15, 1.3][saved] ?? 1))
    } catch {}
    let lk = new URLSearchParams(window.location.search).get("look")
    try {
      lk = lk ?? localStorage.getItem("icc-look")
    } catch {}
    if (lk === "plain") {
      applyLook(lk)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync the saved choice once on mount
      setLook(lk)
    }
    let ac = new URLSearchParams(window.location.search).get("accent")
    try {
      ac = ac ?? localStorage.getItem("icc-accent")
    } catch {}
    if (ac && ACCENTS.some((a) => a.id === ac)) {
      applyAccent(ac)
      setAccent(ac)
    }
    let id = new URLSearchParams(window.location.search).get("font")
    try {
      id = id ?? localStorage.getItem("icc-font-v2")
    } catch {}
    if (id && FONTS.some((f) => f.id === id)) {
      apply(id)
      setFont(id)
    }
  }, [])

  const chooseAccent = (id: string) => {
    setAccent(id)
    applyAccent(id)
    try {
      localStorage.setItem("icc-accent", id)
    } catch {}
  }

  const chooseLook = (id: string) => {
    setLook(id)
    applyLook(id)
    try {
      localStorage.setItem("icc-look", id)
    } catch {}
  }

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
        aria-label="Review settings: design, colour, font and text size"
        className="fixed top-1/2 left-0 z-[45] flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-r-2xl border border-l-0 border-black/10 bg-white px-2.5 py-4 text-foreground shadow-[8px_8px_24px_-12px_rgba(16,24,40,.45)] transition-[padding] hover:pl-3.5 max-sm:top-auto max-sm:bottom-[120px] max-sm:translate-y-0 max-sm:gap-1.5 max-sm:px-1.5 max-sm:py-3"
      >
        <IconTypography aria-hidden className="size-[18px]" stroke={1.8} />
        <span className="text-[0.82rem] font-semibold [writing-mode:vertical-rl] max-sm:text-[0.75rem]">Review</span>
      </PopoverTrigger>
      <PopoverContent side="right" align="center" className="max-h-[min(640px,calc(100svh-24px))] w-[300px] overflow-y-auto p-2">
        <p className="px-2 pt-1 pb-2 text-[0.85rem] font-semibold text-muted-foreground">Design</p>
        <div role="group" aria-label="Design" className="mb-2 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
          {LOOKS.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={look === l.id}
              title={l.note}
              onClick={() => chooseLook(l.id)}
              className={cn("min-h-10 rounded-lg px-3 text-[0.9rem] font-semibold transition-colors", look === l.id ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              {l.name}
            </button>
          ))}
        </div>
        <a href="/scroll-demo" className="mb-2 flex items-center justify-between rounded-xl px-3 py-2 text-[0.92rem] font-semibold text-primary hover:bg-muted">
          Scrolling styles demo <span aria-hidden>→</span>
        </a>
        <a href="/motion-demo" className="mb-2 flex items-center justify-between rounded-xl px-3 py-2 text-[0.92rem] font-semibold text-primary hover:bg-muted">
          Animation and motion demo <span aria-hidden>→</span>
        </a>
        <p className="border-t px-2 pt-3 pb-2 text-[0.85rem] font-semibold text-muted-foreground">Colour</p>
        <ul className="mb-2 flex flex-col gap-1">
          {ACCENTS.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                aria-pressed={accent === a.id}
                onClick={() => chooseAccent(a.id)}
                className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-muted", accent === a.id && "bg-accent")}
              >
                <span aria-hidden className="size-7 shrink-0 rounded-full ring-2 ring-white shadow-[0_0_0_1px_rgba(16,24,40,.15)]" style={{ background: a.swatch }} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.92rem] font-semibold">{a.name}</span>
                  <span className="block text-[0.78rem] text-muted-foreground">{a.note}</span>
                </span>
                {accent === a.id && <IconCheck aria-hidden className="size-4 text-primary" />}
              </button>
            </li>
          ))}
        </ul>
        <p className="border-t px-2 pt-3 pb-2 text-[0.85rem] font-semibold text-muted-foreground">Font for review</p>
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
