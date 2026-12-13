"use client"

// The site's card hover: Aceternity's Glowing Effect, a thin green-and-gold light that follows the
// pointer around the card's edge. Put it as the first child of a card that has `card-elevate`
// (which also gives the card a soft lift). It does nothing for keyboard or touch, so it never
// carries meaning on its own.

import { GlowingEffect } from "@/components/ui/glowing-effect"

export function CardGlow() {
  return (
    <span className="fx pointer-events-none absolute inset-0 rounded-[inherit]">
      <GlowingEffect spread={40} glow proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />
    </span>
  )
}
