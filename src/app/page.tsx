import Image from "next/image"
import Link from "next/link"
import { SiApple, SiGoogleplay } from "@icons-pack/react-simple-icons"
import { IconArrowRight } from "@tabler/icons-react"

import { SiteFooter } from "@/components/site/site-footer"
import { HomeVideo } from "@/components/site/home-video"
import { PieMenu } from "@/components/site/pie-menu"
import { DailyPrayers, FridayKhutbah } from "@/components/site/prayer-panel"
import { Flyers } from "@/components/site/flyers"
import { app, imam, site } from "@/lib/site-data"

const wrap = "mx-auto max-w-[1600px] px-[clamp(16px,2.6vw,48px)]"
const ext = { target: "_blank", rel: "noreferrer" } as const

// Structured data for search engines: the masjid as a place of worship.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Mosque",
  name: site.name,
  alternateName: "Cary Masjid",
  url: "https://www.carymasjid.org/",
  telephone: "+1-919-579-6666",
  image: "https://www.carymasjid.org/media/masjid-poster.jpg",
  address: { "@type": "PostalAddress", streetAddress: "1155 W Chatham St", addressLocality: "Cary", addressRegion: "NC", postalCode: "27511", addressCountry: "US" },
  sameAs: ["https://www.facebook.com/CaryMosque/", "https://www.instagram.com/islamiccenterofcary", "https://www.youtube.com/@IslamicCenterofCary", "https://twitter.com/IslamicCenCary"],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div id="top" />
      <main id="main">
        <h1 className="sr-only">Islamic Center of Cary, a masjid in Cary, North Carolina</h1>
        <HomeVideo />

        {/* Pie menu with daily prayers and Jumuʼah beside it */}
        <section id="explore" aria-label="Explore and prayer times" className={`${wrap} scroll-mt-4 py-[clamp(32px,4vw,64px)]`}>
          <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="flex items-center justify-center">
              <PieMenu />
            </div>
            <DailyPrayers />
            <FridayKhutbah />
          </div>
        </section>

        <Flyers />

        {/* Imam's corner and the app */}
        <section aria-label="Imam's corner and the Cary Masjid app" className={`${wrap} grid gap-5 pb-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}>
          <article aria-labelledby="imam-title" className="grid gap-6 rounded-[28px] border bg-white p-6 sm:grid-cols-[180px_minmax(0,1fr)] md:p-8">
            <Image src={imam.photo} alt={imam.name} width={800} height={749} sizes="180px" className="aspect-square w-[140px] rounded-[22px] object-cover sm:w-full" />
            <div>
              <h2 id="imam-title" className="text-[1.6rem] font-extrabold tracking-[-0.02em]">
                Imam&rsquo;s corner
              </h2>
              <p className="mt-1 font-semibold text-primary">{imam.name}</p>
              <p className="mt-3 text-muted-foreground">{imam.bio[0]}</p>
              <Link href="/about#imam" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                Meet the Imam <IconArrowRight aria-hidden className="size-5" />
              </Link>
            </div>
          </article>
          <article aria-labelledby="app-title" className="flex flex-col justify-between gap-6 rounded-[28px] bg-night p-6 text-white md:p-8">
            <div>
              <h2 id="app-title" className="text-[1.6rem] font-extrabold tracking-[-0.02em]">
                Get the {app.name} app
              </h2>
              <p className="mt-2 text-white/75">Download the Cary Masjid app today for your phone.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={app.ios} {...ext} className="inline-flex min-h-13 items-center gap-3 rounded-2xl bg-white px-5 text-black hover:bg-white/90">
                <SiApple aria-hidden size={24} />
                <span className="text-left leading-tight">
                  <span className="block text-[0.72rem]">Download on the</span>
                  <span className="block text-[1.05rem] font-bold">App Store</span>
                </span>
              </a>
              <a href={app.android} {...ext} className="inline-flex min-h-13 items-center gap-3 rounded-2xl bg-white px-5 text-black hover:bg-white/90">
                <SiGoogleplay aria-hidden size={22} color="default" />
                <span className="text-left leading-tight">
                  <span className="block text-[0.72rem]">Get it on</span>
                  <span className="block text-[1.05rem] font-bold">Google Play</span>
                </span>
              </a>
            </div>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
