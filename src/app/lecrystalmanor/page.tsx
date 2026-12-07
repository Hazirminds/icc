import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, ChefHat, MapPin, Theater, Users } from "lucide-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ManorHero } from "@/components/site/manor-hero"
import { ManorGallery } from "@/components/site/manor-gallery"
import { SimpleReservation } from "@/components/site/reservation-simple"
import { ConnectButton } from "@/components/site/connect-button"
import { BlurFade } from "@/components/ui/blur-fade"
import { MagicCard } from "@/components/ui/magic-card"
import { NumberTicker } from "@/components/ui/number-ticker"
import { TextAnimate } from "@/components/ui/text-animate"
import { manor } from "@/lib/manor-data"

export const metadata: Metadata = {
  title: "Le Crystal Manor · Banquet Hall Reservation · Islamic Center of Cary",
  description: "Reserve Le Crystal Manor, the Islamic Center of Cary banquet hall: up to 350 guests with a commercial kitchen.",
}

const H2 = "text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold tracking-[-0.03em]"
const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

export default function ManorPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Hero: Aceternity Images Slider */}
        <section aria-labelledby="manor-title" className="mt-2 px-3 min-[760px]:px-[clamp(10px,1.4vw,24px)]">
          <ManorHero>
            <div className="max-w-[860px] p-[clamp(22px,3.4vw,56px)] pb-[clamp(136px,9vw,120px)] md:pb-[clamp(72px,7vw,104px)]">
              <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-white/80">
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
                <span aria-hidden className="px-1.5">/</span>
                <span aria-current="page">Le Crystal Manor</span>
              </nav>
              <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[0.8rem] font-bold tracking-[0.12em] uppercase backdrop-blur-md">
                Banquet hall at the Islamic Center of Cary
              </span>
              <h1 id="manor-title" className="mt-3 text-[clamp(2.4rem,5.4vw,5rem)] leading-[1] font-extrabold tracking-[-0.04em] [text-shadow:0_2px_24px_rgba(0,0,0,.35)]">
                <TextAnimate animation="blurInUp" by="character" once as="span">
                  {manor.name}
                </TextAnimate>
              </h1>
              <p className="mt-3 max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.3rem)] text-white/90">
                An elegant hall for weddings, walimas, aqiqahs and community gatherings. Seats up to {manor.capacity} guests, with a commercial kitchen.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href="#reserve" className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-white px-6 font-bold text-primary shadow-lg transition-transform hover:-translate-y-px">
                  Request a date <ArrowDown aria-hidden className="size-5" />
                </a>
                <ConnectButton route="hall" className="min-h-[54px] rounded-full border border-white/40 bg-black/35 px-5 font-bold backdrop-blur-md hover:bg-black/50" />
              </div>
            </div>
          </ManorHero>
        </section>

        {/* Key facts: Magic UI Magic Card + Number Ticker */}
        <section aria-label="Hall at a glance" className={`${wrap} -mt-10`}>
          <ul className="relative z-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { Icon: Users, big: <NumberTicker value={manor.capacity} className="tracking-[-0.04em] text-foreground" />, label: "guests, seated" },
              { Icon: ChefHat, big: "Kitchen", label: "commercial, on site" },
              { Icon: Theater, big: "Stage", label: "for the head table and décor" },
              { Icon: MapPin, big: "On campus", label: manor.address },
            ].map(({ Icon, big, label }, i) => (
              <li key={i}>
                <BlurFade delay={0.1 + i * 0.05} className="h-full">
                  <MagicCard className="h-full rounded-3xl shadow-calm [--background:#fff] [--color-background:#fff]" gradientFrom="#0B6B58" gradientTo="#C9A227" gradientColor="#E7F3EF" gradientOpacity={0.6}>
                    <div className="flex items-start gap-3 p-4 sm:p-5">
                      <span aria-hidden className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-mint text-primary sm:grid">
                        <Icon className="size-6" />
                      </span>
                      <span className="min-w-0">
                        <b className="block text-[1.35rem] leading-tight font-extrabold tracking-[-0.03em] sm:text-[1.6rem]">{big}</b>
                        <span className="block text-[0.86rem] text-muted-foreground">{label}</span>
                      </span>
                    </div>
                  </MagicCard>
                </BlurFade>
              </li>
            ))}
          </ul>
        </section>

        {/* Reservation: shadcn + Magic UI */}
        <section id="reserve" aria-labelledby="reserve-title" className={`${wrap} scroll-mt-24 pt-[clamp(40px,5vw,72px)]`}>
          <div className="mb-5">
            <p className="text-[0.88rem] font-semibold text-muted-foreground">Reservations</p>
            <h2 id="reserve-title" className={H2}>
              Request a date, or talk to us
            </h2>
          </div>
          <SimpleReservation />
        </section>

        {/* Gallery: Aceternity Layout Grid */}
        <section aria-labelledby="gallery-title" className={`${wrap} pt-[clamp(48px,6vw,88px)] pb-[clamp(32px,4vw,56px)]`}>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[0.88rem] font-semibold text-muted-foreground">Inside the hall</p>
              <h2 id="gallery-title" className={H2}>
                See it set for a celebration
              </h2>
            </div>
            <p className="text-[0.9rem] text-soft">Tap a photo to view it larger.</p>
          </div>
          <ManorGallery />
          <p className="mt-6 text-[0.82rem] text-soft">
            Design preview: requests are not sent yet. Hall details and photos from the masjid&rsquo;s current page.{" "}
            <a href={manor.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-semibold whitespace-nowrap text-primary hover:underline">
              View source <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
