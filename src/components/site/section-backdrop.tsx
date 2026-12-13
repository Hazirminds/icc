// A quiet background for tinted sections: Magic UI's Dot Pattern, faded out towards the middle,
// over soft washes of the masjid green and teal. Still (no motion), decorative only.
// The section needs `relative isolate overflow-hidden`.

import { DotPattern } from "@/components/ui/dot-pattern"
import { cn } from "@/lib/utils"

export function SectionBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("fx pointer-events-none absolute inset-0 -z-10", className)}>
      <div className="absolute -top-1/3 -left-1/4 size-[70vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--primary)_10%,transparent),transparent)]" />
      <div className="absolute -right-1/4 -bottom-1/2 size-[60vmax] rounded-full bg-[radial-gradient(closest-side,rgba(47,163,160,.08),transparent)]" />
      <DotPattern width={22} height={22} cr={1.1} className="text-primary/25 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />
      <DotPattern width={22} height={22} cr={1.1} className="text-primary/20 [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_55%)]" />
    </div>
  )
}
