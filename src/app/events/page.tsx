import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EventsBrowser } from "@/components/site/events-browser"
import { Flyers } from "@/components/site/flyers"
import Image from "next/image"
import { BlurFade } from "@/components/ui/blur-fade"
import { Marquee } from "@/components/ui/marquee"
import { PageGlow } from "@/components/site/page-glow"
import { about } from "@/lib/about-data"
import { events } from "@/lib/events-data"
import { AnimatedTitle } from "@/components/site/animated-title"
import { NumberTicker } from "@/components/ui/number-ticker"

export const metadata: Metadata = {
  title: "Events",
  alternates: { canonical: "/events" },
  description: "Programs, lectures, youth, sisters and brothers events at the Islamic Center of Cary.",
}

const posters = about.programs.flatMap((p) => (p.poster ? [p.poster] : []))

export default function EventsPage() {
  const years = new Set(events.map((e) => e.start.slice(0, 4)))
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The same soft light as Prayer times, top to bottom */}
      <main id="main" className="relative isolate overflow-hidden">
        <PageGlow />
        <div className="mx-auto max-w-[1800px] px-[clamp(16px,3.2vw,56px)] pb-10">
        {/* A noticeboard that never stops: the masjid's real program flyers drift slowly behind the
            title (Magic UI Marquee), faded so the words stay easy to read. Still for reduced motion. */}
        <div className="relative isolate -mx-[clamp(16px,3.2vw,56px)] overflow-hidden px-[clamp(16px,3.2vw,56px)]">
          <div aria-hidden className="fx pointer-events-none absolute inset-0 -z-10 flex flex-col justify-center gap-3 opacity-[.22] [mask-image:linear-gradient(90deg,transparent,black_40%,black_80%,transparent)] [&_.animate-marquee]:motion-reduce:[animation:none]">
            {[false, true].map((rev) => (
              <Marquee key={String(rev)} reverse={rev} repeat={3} className="-rotate-[4deg] p-0 [--duration:90s] [--gap:12px]">
                {(rev ? [...posters].reverse() : posters).map((src) => (
                  <span key={src} className="relative block h-[190px] w-[150px] shrink-0 overflow-hidden rounded-xl bg-white">
                    <Image src={src} alt="" fill sizes="150px" className="object-cover" />
                  </span>
                ))}
              </Marquee>
            ))}
          </div>
          <div aria-hidden className="fx pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_85%,transparent)_45%,transparent_100%)]" />
        <BlurFade className="pt-4 pb-10 md:pt-8 md:pb-14">
          <nav aria-label="Breadcrumb" className="mb-3 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Events</span>
          </nav>
          <h1 className="my-[0.3em] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
            <AnimatedTitle>{"Gather, learn and serve together."}</AnimatedTitle>
          </h1>
          <p className="max-w-[62ch] text-[1.05rem] text-muted-foreground">
            Lectures, Iqra School, youth, sisters and brothers programs at the Islamic Center of Cary. <NumberTicker value={events.length} className="tracking-normal text-inherit" /> events from{" "}
            {Math.min(...[...years].map(Number))} to {Math.max(...[...years].map(Number))}, newest first.
          </p>
          <p className="mt-3 text-[0.85rem] text-soft">
            Copied from the masjid&rsquo;s current events page.
            <a href="https://www.carymasjid.org/our-events/" target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-0.5 font-semibold whitespace-nowrap text-primary hover:underline">
              View source <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          </p>
        </BlurFade>
        </div>
        <Flyers />
        <h2 className="mb-4 text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.03em]">All events</h2>
        <Suspense>
          <EventsBrowser />
        </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
