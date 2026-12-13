"use client"

// A thin bar under the menu that fills as you read down a long page (Magic UI Scroll Progress),
// in the site's colour. Part of the new design, so Plain mode hides it.

import { ScrollProgress } from "@/components/ui/scroll-progress"

export function ReadingProgress() {
  return <ScrollProgress aria-hidden className="fx top-[84px] z-[39] h-1 bg-none bg-[linear-gradient(90deg,var(--primary),var(--primary-2))]" />
}
