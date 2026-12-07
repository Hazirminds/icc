"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"

/** Design options offered for client review. Each lists the component libraries it is built with. */
export const WHEEL_DESIGNS = [
  { id: 1, name: "Calm petals", tech: "Custom SVG petals · Motion · shadcn toggle" },
  { id: 2, name: "Orbit", tech: "Magic UI Orbiting Circles · Blur Fade" },
  { id: 3, name: "Rotary dial", tech: "Motion spring dial · Aceternity Glowing Effect · shadcn Button" },
] as const

export const CARD_DESIGNS = [
  { id: 1, name: "Serene", tech: "shadcn table · Tailwind cards" },
  { id: 2, name: "Night", tech: "Magic UI Magic Card · Animated Circular Progress" },
  { id: 3, name: "Tiles", tech: "Aceternity Glowing Effect · Motion layout" },
] as const

type Design = { wheel: number; cards: number }
type Ctx = Design & { set: (d: Partial<Design>) => void }

const DesignCtx = createContext<Ctx>({ wheel: 3, cards: 3, set: () => {} })

const clamp = (n: number) => (n >= 1 && n <= 3 ? n : 3)

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [design, setDesign] = useState<Design>({ wheel: 3, cards: 3 })

  // Read ?wheel=&cards= (shareable review links), else the last choice on this device.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    let saved: Partial<Design> = {}
    try {
      saved = JSON.parse(localStorage.getItem("icc-design") ?? "{}")
    } catch {}
    const next = {
      wheel: clamp(Number(q.get("wheel") ?? saved.wheel ?? 3)),
      cards: clamp(Number(q.get("cards") ?? saved.cards ?? 3)),
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync from URL/storage once on mount
    setDesign(next)
  }, [])

  const set = useCallback((d: Partial<Design>) => {
    setDesign((prev) => {
      const next = { ...prev, ...d }
      try {
        localStorage.setItem("icc-design", JSON.stringify(next))
      } catch {}
      const url = new URL(window.location.href)
      url.searchParams.set("wheel", String(next.wheel))
      url.searchParams.set("cards", String(next.cards))
      window.history.replaceState(null, "", url)
      return next
    })
  }, [])

  return <DesignCtx.Provider value={{ ...design, set }}>{children}</DesignCtx.Provider>
}

export const useDesign = () => useContext(DesignCtx)
