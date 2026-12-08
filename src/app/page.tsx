import { SiteFooter } from "@/components/site/site-footer"
import { HomeExperience } from "@/components/site/home-experience"
import { site } from "@/lib/site-data"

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

// The home page is the masjid video and the pie menu. Everything else lives on its own page.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main">
        <h1 className="sr-only">Islamic Center of Cary, a masjid in Cary, North Carolina</h1>
        <HomeExperience />
      </main>
      <SiteFooter />
    </>
  )
}
