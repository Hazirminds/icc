import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PieMenu } from "@/components/site/pie-menu"
import { MasjidVideo } from "@/components/site/masjid-video"
import { TilesJumuah, TilesToday } from "@/components/site/cards-alt"
import { PrayerActions } from "@/components/site/prayer-cards"
import { EventsStrip } from "@/components/site/events-strip"
import { site } from "@/lib/site-data"

const wrap = "mx-auto max-w-[1600px] px-[clamp(16px,2.6vw,48px)]"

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
  sameAs: ["https://www.facebook.com/CaryMosque/", "https://www.youtube.com/channel/UCQ8_QRy3O2FDPyh0pP6WrQg", "https://twitter.com/CaryMasjid"],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Video and the pie menu */}
        <section aria-labelledby="home-title" className={`${wrap} pt-4 pb-[clamp(32px,4vw,64px)] md:pt-8`}>
          <h1 id="home-title" className="max-w-[22ch] text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.04] font-extrabold tracking-[-0.035em]">
            Islamic Center of Cary
            <span className="block text-[0.5em] leading-snug font-semibold tracking-[-0.01em] text-muted-foreground">A masjid for prayer, learning and community in Cary, North Carolina</span>
          </h1>
          <div className="mt-6 grid items-center gap-[clamp(20px,3vw,48px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <MasjidVideo className="h-full min-h-0 md:min-h-[min(68svh,640px)]" />
            <PieMenu />
          </div>
        </section>

        {/* Prayer times: the one place on the site they appear */}
        <section id="prayer-times" aria-labelledby="prayer-title" className={`${wrap} scroll-mt-24 pb-[clamp(32px,4vw,64px)]`}>
          <h2 id="prayer-title" className="text-[clamp(1.7rem,2.8vw,2.4rem)] leading-tight font-extrabold tracking-[-0.03em]">
            Prayer times
          </h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <TilesToday />
            <div className="flex flex-col gap-4">
              <TilesJumuah />
              <PrayerActions />
            </div>
          </div>
        </section>
        <EventsStrip />
      </main>
      <SiteFooter />
    </>
  )
}
