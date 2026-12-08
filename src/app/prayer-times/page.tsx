import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiApple, SiGoogleplay } from "@icons-pack/react-simple-icons"
import { IconCircleCheck } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { DailyPrayers, FridayKhutbah } from "@/components/site/prayer-panel"
import { app } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Prayer times and Jumuʼah",
  alternates: { canonical: "/prayer-times" },
  description: "Daily adhan and iqamah times, the three Jumuʼah shifts with khateebs and topic, the monthly schedule and the Cary Masjid app.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const ext = { target: "_blank", rel: "noreferrer" } as const

// From the masjid's app flyer.
const APP_FEATURES = [
  "Stay updated with prayer, iqama and Jumuʼah timings",
  "Access the latest information on masjid updates and events",
  "Make secure donations with ease",
  "Learn more about the Cary Masjid community and its offerings",
]

export default function PrayerTimesPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="page-title" className={`${wrap} pt-6 pb-[clamp(40px,5vw,72px)] md:pt-10`}>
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

        <section id="app" aria-labelledby="app-title" className="scroll-mt-24 bg-sand py-[clamp(48px,6vw,96px)]">
          <div className={`${wrap} grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16`}>
            <div>
              <h2 id="app-title" className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
                Download the {app.name} app
              </h2>
              <ul className="mt-6 flex flex-col gap-3 text-[1.08rem]">
                {APP_FEATURES.map((f) => (
                  <li key={f} className="flex gap-3">
                    <IconCircleCheck aria-hidden className="mt-0.5 size-6 shrink-0 text-primary" stroke={1.7} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={app.ios} {...ext} className="inline-flex min-h-14 items-center gap-3 rounded-2xl bg-foreground px-5 text-white hover:bg-foreground/90">
                  <SiApple aria-hidden size={26} />
                  <span className="text-left leading-tight">
                    <span className="block text-[0.72rem]">Download on the</span>
                    <span className="block text-[1.1rem] font-bold">App Store</span>
                  </span>
                </a>
                <a href={app.android} {...ext} className="inline-flex min-h-14 items-center gap-3 rounded-2xl bg-foreground px-5 text-white hover:bg-foreground/90">
                  <SiGoogleplay aria-hidden size={24} />
                  <span className="text-left leading-tight">
                    <span className="block text-[0.72rem]">Get it on</span>
                    <span className="block text-[1.1rem] font-bold">Google Play</span>
                  </span>
                </a>
              </div>
            </div>
            <Image
              src="/media/app-promo.webp"
              alt="The Cary Masjid app on a phone, showing prayer times, donations and news, with App Store and Google Play QR codes"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="mx-auto w-full max-w-[460px] rounded-[28px] shadow-calm"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
