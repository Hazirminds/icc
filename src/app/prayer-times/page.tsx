import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { DailyPrayers, FridayKhutbah } from "@/components/site/prayer-panel"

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
      <main id="main">
        <section aria-labelledby="page-title" className={`${wrap} pt-6 pb-[clamp(48px,6vw,96px)] md:pt-10`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Prayer times</span>
          </nav>
          <h1 id="page-title" className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
            Prayer times
          </h1>
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
            <DailyPrayers />
            <FridayKhutbah />
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  )
}
