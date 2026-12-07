import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EventsBrowser } from "@/components/site/events-browser"
import { BlurFade } from "@/components/ui/blur-fade"
import { events } from "@/lib/events-data"

export const metadata: Metadata = {
  title: "Events",
  alternates: { canonical: "/events" },
  description: "Programs, lectures, youth, sisters and brothers events at the Islamic Center of Cary.",
}

export default function EventsPage() {
  const years = new Set(events.map((e) => e.start.slice(0, 4)))
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1800px] px-[clamp(16px,3.2vw,56px)] pb-10">
        <BlurFade className="pt-4 pb-8 md:pt-8">
          <nav aria-label="Breadcrumb" className="mb-3 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Events</span>
          </nav>
          <p className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-muted-foreground">
            <span aria-hidden className="size-2 rounded-full bg-primary shadow-[0_0_0_4px_rgba(11,107,88,.18)]" />
            Our events
          </p>
          <h1 className="my-[0.3em] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
            Gather, learn and serve together.
          </h1>
          <p className="max-w-[62ch] text-[1.05rem] text-muted-foreground">
            Lectures, Iqra School, youth, sisters and brothers programs at the Islamic Center of Cary. {events.length} events from{" "}
            {Math.min(...[...years].map(Number))} to {Math.max(...[...years].map(Number))}, newest first.
          </p>
          <p className="mt-3 text-[0.85rem] text-soft">
            Copied from the masjid&rsquo;s current events page.
            <a href="https://www.carymasjid.org/our-events/" target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-0.5 font-semibold whitespace-nowrap text-primary hover:underline">
              View source <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          </p>
        </BlurFade>
        <Suspense>
          <EventsBrowser />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  )
}
