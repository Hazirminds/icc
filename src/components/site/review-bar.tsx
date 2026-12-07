"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Eye } from "lucide-react"

import { CARD_DESIGNS, WHEEL_DESIGNS, useDesign } from "./design-context"
import { cn } from "@/lib/utils"

/** Floating bar for client review: switch wheel and card designs. Not part of the final site. */
export function ReviewBar() {
  const { wheel, cards, set } = useDesign()
  const [open, setOpen] = useState(true)
  const w = WHEEL_DESIGNS.find((d) => d.id === wheel)!
  const c = CARD_DESIGNS.find((d) => d.id === cards)!

  const group = (
    label: string,
    options: readonly { id: number; name: string; tech: string }[],
    value: number,
    onPick: (id: number) => void
  ) => (
    <div role="group" aria-label={`${label} design`} className="flex items-center gap-1">
      <span className="px-1.5 text-white/55">{label}</span>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          title={o.tech}
          onClick={() => onPick(o.id)}
          className={cn(
            "flex min-h-9 items-center gap-1.5 rounded-[10px] px-2.5 whitespace-nowrap transition-colors",
            value === o.id ? "bg-white text-[#111]" : "hover:bg-white/10"
          )}
        >
          <b className={cn("grid size-5 place-items-center rounded-full text-[11px]", value === o.id ? "bg-primary text-white" : "bg-white/15")}>
            {o.id}
          </b>
          {o.name}
        </button>
      ))}
    </div>
  )

  return (
    <aside
      aria-label="Design review"
      className="fixed bottom-[88px] left-1/2 z-[70] sm:bottom-3.5 w-max max-w-[calc(100vw-24px)] -translate-x-1/2 rounded-2xl bg-[rgba(14,14,18,.92)] p-1.5 text-[13px] font-medium text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,.5)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none]">
        <span className="flex items-center gap-1.5 pr-1 pl-2 whitespace-nowrap text-white/70">
          <Eye aria-hidden className="size-4" /> Review
        </span>
        {open && (
          <>
            <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-white/15" />
            {group("Wheel", WHEEL_DESIGNS, wheel, (id) => set({ wheel: id }))}
            <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-white/15" />
            {group("Cards", CARD_DESIGNS, cards, (id) => set({ cards: id }))}
          </>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Hide design options" : "Show design options"}
          className="ml-1 grid size-9 shrink-0 place-items-center rounded-[10px] hover:bg-white/10"
        >
          {open ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
        </button>
      </div>
      {open && (
        <p aria-live="polite" className="truncate px-2.5 pt-1 pb-0.5 text-[11.5px] text-white/60">
          <span className="text-white/85">Wheel {w.id}:</span> {w.tech} <span className="px-1 text-white/30">|</span>
          <span className="text-white/85">Cards {c.id}:</span> {c.tech}
        </p>
      )}
    </aside>
  )
}
