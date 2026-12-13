// The site's soft-light background, first tried behind the Donate title: washes of masjid green and
// a cooler teal, like light through the masjid windows. No yellow or gold (owner's rule). `PageGlow`
// lights a whole page and fades away before the footer, so the page ends on its plain background
// with no band or edge. Put it as the first child of an element with `relative isolate overflow-hidden`.
// Still (no motion) and decorative only.

import { cn } from "@/lib/utils"

// colours follow the theme (see the Review tab's colour options)
const GREEN = "var(--primary)"
const TEAL = "var(--primary-2)"

function Light({ className, rgb, strength }: { className: string; rgb: string; strength: number }) {
  return (
    <div
      className={cn("absolute rounded-full", className)}
      style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${rgb} ${Math.round(strength * 100)}%, transparent), color-mix(in srgb, ${rgb} ${Math.round(strength * 36)}%, transparent) 45%, transparent 70%)` }}
    />
  )
}

/** Soft light for a whole page: teal at the top right, green on the left lower down and a faint
 *  green further down, all fading out well before the bottom. */
export function PageGlow({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("fx pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,black_0%,black_55%,transparent_92%)]", className)}>
      <Light className="-top-[22rem] right-[-12%] size-[min(1100px,120vw)]" rgb={TEAL} strength={0.2} />
      <Light className="top-[16rem] left-[-22%] size-[min(900px,100vw)]" rgb={GREEN} strength={0.13} />
      <Light className="top-[40%] right-[-18%] size-[min(820px,95vw)]" rgb={GREEN} strength={0.08} />
    </div>
  )
}

/** The same light for the footer on every page: teal rising from the lower left, green from the
 *  upper right, so the footer feels part of the page above it. */
export function FooterGlow({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("fx pointer-events-none absolute inset-0 -z-10", className)}>
      <Light className="-bottom-[26rem] -left-[14%] size-[min(1000px,115vw)]" rgb={TEAL} strength={0.18} />
      <Light className="-top-[20rem] right-[-10%] size-[min(900px,100vw)]" rgb={GREEN} strength={0.1} />
    </div>
  )
}
