import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, ChefHat, MapPin, Phone, Send, Theater, Users } from "lucide-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ManorGallery } from "@/components/site/manor-gallery"
import { ReservationForm } from "@/components/site/reservation-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"
import { manor, manorContacts } from "@/lib/manor-data"

export const metadata: Metadata = {
  title: "Le Crystal Manor · Banquet Hall Reservation · Islamic Center of Cary",
  description: "Reserve Le Crystal Manor, the Islamic Center of Cary banquet hall: up to 350 guests with a commercial kitchen.",
}

const H2 = "text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold tracking-[-0.03em]"

export default function ManorPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section aria-labelledby="manor-title" className="px-3 min-[760px]:px-[clamp(10px,1.4vw,24px)]">
          <div className="relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[28px] bg-night text-white md:min-h-[min(78vh,760px)]">
            <Image src="/media/manor/hall-2.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.62)_0%,rgba(0,0,0,.2)_55%,transparent_80%),linear-gradient(0deg,rgba(0,0,0,.6),transparent_55%)]" />
            <div className="max-w-[860px] p-[clamp(22px,3.4vw,56px)] pb-[clamp(72px,7vw,104px)]">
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
                {manor.name}
              </h1>
              <p className="mt-3 max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.3rem)] text-white/90">
                An elegant hall for weddings, walimas, aqiqahs and community gatherings. Seats up to {manor.capacity} guests, with a
                commercial kitchen.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href="#reserve" className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-white px-6 font-bold text-primary shadow-lg transition-transform hover:-translate-y-px">
                  Request a date <ArrowDown aria-hidden className="size-5" />
                </a>
                <a href={`tel:${manorContacts[0].tel}`} className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/40 bg-black/35 px-5 font-bold backdrop-blur-md hover:bg-black/50">
                  <Phone aria-hidden className="size-5" /> Call {manorContacts[0].phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Key facts */}
        <section aria-label="Hall at a glance" className="mx-auto -mt-10 max-w-[1500px] px-[clamp(16px,3.2vw,56px)]">
          <ul className="relative z-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { Icon: Users, big: <><NumberTicker value={manor.capacity} className="tracking-[-0.04em] text-foreground" /></>, label: "guests, seated" },
              { Icon: ChefHat, big: "Kitchen", label: "commercial, on site" },
              { Icon: Theater, big: "Stage", label: "for the head table and décor" },
              { Icon: MapPin, big: "On campus", label: manor.address },
            ].map(({ Icon, big, label }, i) => (
              <BlurFade key={i} delay={0.1 + i * 0.05} className="h-full">
                <li className="flex h-full items-start gap-3 rounded-3xl border bg-card p-4 shadow-calm sm:p-5">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mint text-primary">
                    <Icon className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <b className="block text-[1.35rem] leading-tight font-extrabold tracking-[-0.03em] sm:text-[1.6rem]">{big}</b>
                    <span className="block text-[0.86rem] text-muted-foreground">{label}</span>
                  </span>
                </li>
              </BlurFade>
            ))}
          </ul>
        </section>

        {/* Gallery */}
        <section aria-labelledby="gallery-title" className="mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)] pt-[clamp(48px,6vw,88px)]">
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
        </section>

        {/* How it works */}
        <section aria-labelledby="how-title" className="mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)] pt-[clamp(48px,6vw,88px)]">
          <h2 id="how-title" className={`${H2} mb-5`}>
            Reserving is simple
          </h2>
          <ol className="grid gap-3 md:grid-cols-3">
            {[
              { Icon: Send, t: "Send a request", d: "Tell us your event, guest count and preferred date. It takes about a minute." },
              { Icon: Phone, t: "A coordinator calls you", d: "They confirm availability and walk you through the details of your booking." },
              { Icon: Users, t: "Celebrate", d: `Welcome up to ${manor.capacity} guests to Le Crystal Manor.` },
            ].map(({ Icon, t, d }, i) => (
              <BlurFade key={t} inView delay={i * 0.06}>
                <li className="flex h-full gap-4 rounded-3xl border bg-card p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground text-[1.05rem] font-extrabold text-white">{i + 1}</span>
                  <span>
                    <b className="flex items-center gap-2 text-[1.08rem]">
                      {t} <Icon aria-hidden className="size-4 text-primary" />
                    </b>
                    <span className="mt-1 block text-[0.94rem] text-muted-foreground">{d}</span>
                  </span>
                </li>
              </BlurFade>
            ))}
          </ol>
        </section>

        {/* Reservation */}
        <section id="reserve" aria-labelledby="reserve-title" className="mx-auto max-w-[1500px] scroll-mt-4 px-[clamp(16px,3.2vw,56px)] pt-[clamp(48px,6vw,88px)] pb-[clamp(40px,5vw,72px)]">
          <div className="mb-5">
            <p className="text-[0.88rem] font-semibold text-muted-foreground">Reservation request</p>
            <h2 id="reserve-title" className={H2}>
              Request your date
            </h2>
            <p className="mt-1 max-w-[60ch] text-muted-foreground">Four short steps. A coordinator confirms availability with you before anything is booked.</p>
          </div>
          <ReservationForm />
          <p className="mt-5 text-[0.82rem] text-soft">
            Design preview: requests are not sent yet. Hall details from the masjid&rsquo;s current page.{" "}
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
