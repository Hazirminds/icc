import type { Metadata } from "next"
import { Cormorant_Garamond } from "next/font/google"
import { IconArrowUpRight } from "@tabler/icons-react"

import "./manor.css"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ManorHero } from "@/components/manor/manor-hero"
import { ManorHighlights } from "@/components/manor/manor-highlights"
import { ManorGallery } from "@/components/manor/manor-gallery"
import { ManorReserve } from "@/components/manor/manor-reserve"
import { manor } from "@/lib/manor-data"
import { PageGlow } from "@/components/site/page-glow"

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-manor-display" })

export const metadata: Metadata = {
  title: "Le Crystal Manor Banquet Hall",
  alternates: { canonical: "/lecrystalmanor" },
  description: "Reserve Le Crystal Manor, the Islamic Center of Cary banquet hall: up to 350 guests with a commercial kitchen.",
}

export default function ManorPage() {
  return (
    <div className={`manor ${display.variable}`}>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        <ManorHero />
        <ManorHighlights />
        <ManorGallery />
        <ManorReserve />
        <p className="mx-auto max-w-[1760px] px-[clamp(18px,4vw,64px)] pb-10 text-center text-[0.82rem] text-[var(--m-muted)]">
          Design preview: requests are not sent yet. Hall details, photos and the video tour are from the masjid&rsquo;s current page.{" "}
          <a href={manor.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-semibold whitespace-nowrap text-[var(--m-rose-deep)] hover:underline">
            View source <IconArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </p>
      </main>
      <SiteFooter />
    </div>
  )
}
