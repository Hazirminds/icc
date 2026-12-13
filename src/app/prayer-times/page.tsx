import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { DailyPrayers, FridayKhutbah } from "@/components/site/prayer-panel"
import { BorderBeam } from "@/components/ui/border-beam"
import { PageGlow } from "@/components/site/page-glow"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Prayer times and Jumuʼah",
  alternates: { canonical: "/prayer-times" },
  description: "Daily adhan and iqamah times, the three Jumuʼah shifts with khateebs and topic and the monthly schedule.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

export default function PrayerTimesPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* Warm light for the whole page (the Donate title's glow, carried top to bottom) */}
      <main id="main" className="relative isolate overflow-hidden">
        <PageGlow />
        {/* A light, faded photo of the main musalla at the top right, melting into the page
            (no dark shade; the title stays dark on a light background). */}
        <div aria-hidden className="fx pointer-events-none absolute inset-x-0 top-0 -z-10 h-[clamp(320px,40vw,520px)] [mask-image:radial-gradient(ellipse_75%_95%_at_85%_0%,black_25%,transparent_75%)]">
          <Image src="/media/about/musalla.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%] opacity-[.48] saturate-[.95] brightness-[.92]" />
        </div>
        <section aria-labelledby="page-title">
          <div className={`${wrap} pt-6 pb-[clamp(48px,6vw,96px)] md:pt-10`}>
            <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
              <span aria-hidden className="px-1.5">
                /
              </span>
              <span aria-current="page">Prayer times</span>
            </nav>
            <h1 id="page-title" className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
              <AnimatedTitle>{"Prayer times"}</AnimatedTitle>
            </h1>
            <p className="mt-3 max-w-[560px] text-[1.1rem] text-muted-foreground">Adhan and iqamah at the Islamic Center of Cary, with this Friday’s three Jumuʼah shifts.</p>
            <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
              {/* Threads: two lines of masjid green and teal (Magic UI Border Beam) travel around each prayer
                  card, following its rounded corners. Each card's threads run at their own pace. */}
              {[
                { Card: DailyPrayers, duration: 9, reverse: false },
                { Card: FridayKhutbah, duration: 11, reverse: true },
              ].map(({ Card, duration, reverse }, i) => (
                <div key={i} className="relative h-full rounded-[28px] shadow-[0_30px_60px_-34px_rgba(7,38,31,.55)]">
                  <Card />
                  {[0, duration / 2].map((delay) => (
                    <BorderBeam
                      key={delay}
                      size={240}
                      duration={duration}
                      delay={delay}
                      reverse={reverse}
                      borderWidth={3}
                      colorFrom="var(--primary)"
                      colorTo="var(--primary-2)"
                      style={{ offsetPath: "rect(0 auto auto 0 round 28px)" }}
                      className="fx motion-reduce:hidden"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
