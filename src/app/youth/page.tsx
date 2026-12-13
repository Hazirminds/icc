import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiInstagram, SiWhatsapp } from "@icons-pack/react-simple-icons"
import { IconArrowRight, IconArrowUpRight, IconMail } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EventCard } from "@/components/site/event-card"
import { BlurFade } from "@/components/ui/blur-fade"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { events } from "@/lib/events-data"
import { youth } from "@/lib/youth-data"
import { CardGlow } from "@/components/site/card-glow"
import { Particles } from "@/components/ui/particles"
import { ReadingProgress } from "@/components/site/reading-progress"
import { ScrollTilt } from "@/components/site/scroll-tilt"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "ICC Youth",
  alternates: { canonical: "/youth" },
  description: "ICC Youth: halaqahs, socials, volunteering, mentorship and college and career help for brothers and sisters aged 13 and up at the Islamic Center of Cary.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(2rem,3.8vw,3.2rem)] leading-[1] font-extrabold tracking-[-0.04em]"
// The youth brand colour, from the ICC Youth logo.
const TEAL = "var(--youth-accent, #0098b3)"

const youthEvents = events.filter((e) => e.categories.includes("youth"))
const recent = youthEvents.slice(0, 4)
const ext = { target: "_blank", rel: "noreferrer" } as const
// Bento layout for six photos: two wide tiles, four tall ones, every row filled.
const TILE = ["col-span-2 row-span-2", "row-span-2", "row-span-2", "col-span-2 row-span-2 md:col-span-2", "row-span-2", "row-span-2"]

export default function YouthPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main" className="bg-black text-white">
        <ReadingProgress />
        {/* Intro: headline, then the group photo uncropped */}
        <section aria-labelledby="page-title" className={`${wrap} relative isolate pt-8 pb-4 md:pt-12`}>
          {/* Energy: Magic UI Particles, small teal and white points drifting and leaning away from the pointer */}
          <Particles className="fx absolute inset-0 -z-10 motion-reduce:hidden" quantity={90} ease={70} size={0.6} color="#34c7d4" refresh={false} />
          <nav aria-label="Breadcrumb" className="mb-6 text-[0.88rem] text-white/60">
            <Link href="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">ICC Youth</span>
          </nav>
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14">
            <BlurFade>
              <h1 id="page-title" className="max-w-[13ch] text-[clamp(3rem,7vw,6.6rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">
                <AnimatedTitle>{"A home for the youth of our community."}</AnimatedTitle>
              </h1>
            </BlurFade>
            <div className="lg:pb-3">
              <p className="max-w-[46ch] text-[1.12rem] leading-relaxed text-white/75">
                Halaqahs, socials, sports, volunteering and mentorship for {youth.ages.toLowerCase()} at the Islamic Center of Cary.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={youth.whatsapp} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full px-6 font-semibold text-black transition-transform hover:-translate-y-0.5" style={{ background: TEAL }}>
                  <SiWhatsapp aria-hidden size={20} /> Join the WhatsApp group
                </a>
                <a href={youth.instagram.href} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/25 px-6 font-semibold transition-colors hover:border-white/60">
                  <SiInstagram aria-hidden size={18} /> {youth.instagram.handle}
                </a>
              </div>
            </div>
          </div>
          <figure className="relative mt-10 md:mt-14">
            {/* The group photo tilts up to face you as it scrolls into view */}
            <ScrollTilt>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] sm:aspect-[1600/820]">
                <Image src={youth.photo} alt={youth.photoAlt} fill priority sizes="(max-width: 1500px) 100vw, 1500px" className="object-cover object-[50%_40%]" />
              </div>
            </ScrollTilt>
            <Image src={youth.logo} alt="ICC Youth logo" width={520} height={571} className="absolute -bottom-8 right-5 w-[96px] rounded-[22px] border-4 border-black sm:w-[140px] md:right-10 md:w-[170px]" />
            <figcaption className="mt-4 pr-[120px] text-[0.9rem] text-white/55 sm:pr-[170px] md:pr-[230px]">ICC Youth brothers and sisters at a bowling night.</figcaption>
          </figure>
        </section>

        {/* Mission and vision */}
        <section aria-label="Mission and vision" className={`${wrap} grid gap-12 py-[clamp(56px,7vw,112px)] md:grid-cols-2 md:gap-20`}>
          {[
            { label: "Our mission", text: youth.mission },
            { label: "Our vision", text: youth.vision },
          ].map((m) => (
            <div key={m.label} className="border-t-2 pt-6" style={{ borderColor: TEAL }}>
              <h2 className="font-sans text-[1.1rem] font-bold" style={{ color: TEAL }}>
                {m.label}
              </h2>
              <p className="mt-4 text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.25] font-semibold tracking-[-0.025em]">{m.text}</p>
            </div>
          ))}
        </section>

        {/* Programs, each with a real poster */}
        <section aria-labelledby="programs-title" className="bg-[#0b0d0e] py-[clamp(56px,7vw,112px)]">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="programs-title" className={H2}>
                What we do
              </h2>
              <a href={`mailto:${youth.email}?subject=Interested in ICC Youth`} className="inline-flex items-center gap-2 font-semibold hover:underline" style={{ color: TEAL }}>
                Interested? Email the youth team <IconArrowRight aria-hidden className="size-5" />
              </a>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {youth.programs.map((g) => (
                <article key={g.group} className="card-elevate group overflow-hidden rounded-[28px] bg-[#16191b]">
                  <CardGlow />
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={g.image} alt={g.imageAlt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="text-[1.6rem] font-extrabold tracking-[-0.03em]">{g.group}</h3>
                    <dl className="mt-4 divide-y divide-white/10">
                      {g.items.map((it) => (
                        <div key={it.title} className="py-3.5">
                          <dt className="font-semibold">{it.title}</dt>
                          <dd className="mt-0.5 text-[0.95rem] text-white/60">{it.text}</dd>
                        </div>
                      ))}
                    </dl>
                    {(() => {
                      const cta = [
                        { label: "View on calendar", href: youth.calendarHref, external: false },
                        { label: "Donate to IAC Youth", href: youth.aidFund, external: true },
                        { label: "Interested? Email us", href: `mailto:${youth.email}?subject=Interested in ICC Youth`, external: false },
                      ][youth.programs.indexOf(g)]
                      return (
                        <a href={cta.href} {...(cta.external ? ext : {})} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 font-semibold transition-colors hover:border-white/60">
                          {cta.label} <IconArrowRight aria-hidden className="size-4" />
                        </a>
                      )
                    })()}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Recent events */}
        <section aria-labelledby="events-title" className={`${wrap} py-[clamp(56px,7vw,112px)]`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="events-title" className={H2}>
              Latest youth events
            </h2>
            <Link href="/events?category=youth" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-black hover:bg-white/90">
              All {youthEvents.length} youth events <IconArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((e, i) => (
              <li key={e.id} className="h-[460px]">
                <EventCard event={e} variant="tall" priority={i < 2} />
              </li>
            ))}
          </ul>
        </section>

        {/* Photos from the two albums */}
        <section aria-labelledby="photos-title" className="bg-[#0b0d0e] py-[clamp(56px,7vw,112px)]">
          <div className={wrap}>
            <Tabs defaultValue={youth.albums[0].id}>
              <div className="flex flex-wrap items-end justify-between gap-5">
                <h2 id="photos-title" className={H2}>
                  Moments together
                </h2>
                <TabsList className="h-auto rounded-full bg-white/10 p-1">
                  {youth.albums.map((al) => (
                    <TabsTrigger key={al.id} value={al.id} className="h-11 rounded-full px-5 text-[0.98rem] font-semibold text-white/70 data-active:bg-white data-active:text-black">
                      {al.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              {youth.albums.map((al) => (
                <TabsContent key={al.id} value={al.id} className="mt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="text-white/70">{al.when}</p>
                    <a href={al.href} {...ext} className="inline-flex items-center gap-1.5 font-semibold hover:underline" style={{ color: TEAL }}>
                      See all {al.count} photos <IconArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </div>
                  <ul className="mt-5 grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[clamp(150px,15vw,230px)] md:grid-cols-4">
                    {al.photos.map((ph, i) => (
                      <li key={ph.src} className={`group relative overflow-hidden rounded-[22px] ${TILE[i]}`}>
                        <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 768px) 50vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* Join */}
        <section aria-labelledby="join-title" className="pt-[clamp(48px,6vw,88px)] pb-[clamp(24px,3vw,40px)]">
          <div className={wrap}>
            <div className="grid items-center gap-10 overflow-hidden rounded-[36px] p-7 text-black md:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]" style={{ background: TEAL }}>
              <div>
                <h2 id="join-title" className={H2}>
                  Join ICC Youth
                </h2>
                <p className="mt-4 max-w-[46ch] text-[1.1rem] text-black/75">
                  Scan the code or tap the button to join the ICC Youth General Updates group on WhatsApp for updates.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={youth.whatsapp} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-black px-6 font-semibold text-white hover:bg-black/85">
                    <SiWhatsapp aria-hidden size={20} /> Join on WhatsApp
                  </a>
                  <a href={youth.instagram.href} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-white/30 px-6 font-semibold hover:bg-white/45">
                    <SiInstagram aria-hidden size={18} /> Follow {youth.instagram.handle}
                  </a>
                  <a href={`mailto:${youth.email}`} className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-white/30 px-6 font-semibold hover:bg-white/45">
                    <IconMail aria-hidden className="size-5" /> {youth.email}
                  </a>
                </div>
              </div>
              <Image src={youth.whatsappQr} alt="QR code to join the ICC Youth General Updates WhatsApp group" width={700} height={695} className="mx-auto w-full max-w-[340px] rounded-[28px] shadow-[0_30px_60px_-20px_rgba(0,0,0,.5)]" />
            </div>
          </div>
        </section>

        {/* Resources and support */}
        <section aria-label="Resources and support" className={`${wrap} grid gap-4 py-[clamp(40px,5vw,72px)] md:grid-cols-2`}>
          <a href={youth.resources.href} {...ext} className="card-elevate group flex flex-col justify-between gap-8 rounded-[28px] bg-[#16191b] p-7 transition-colors hover:bg-[#1d2124] md:p-9">
            <CardGlow />
            <span>
              <span className="block text-[1.7rem] font-extrabold tracking-[-0.03em]">College and career planning</span>
              <span className="mt-2 block text-white/65">{youth.resources.text}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-semibold" style={{ color: TEAL }}>
              Open the resource folder <IconArrowUpRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
          <div className="card-elevate flex flex-col justify-between gap-8 rounded-[28px] bg-[#16191b] p-7 md:p-9">
            <CardGlow />
            <span>
              <span className="block text-[1.7rem] font-extrabold tracking-[-0.03em]">Support ICC Youth</span>
              <span className="mt-2 block text-white/65">{youth.donate.text}</span>
            </span>
            <span className="flex flex-wrap gap-3">
              <a href={youth.donate.href} {...ext} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-black hover:bg-white/90">
                Donate to ICC Youth <IconArrowUpRight aria-hidden className="size-4" />
              </a>
              <a href={youth.aidFund} {...ext} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-semibold hover:border-white/60">
                IAC Youth aid fund <IconArrowUpRight aria-hidden className="size-4" />
              </a>
            </span>
          </div>
        </section>

        <p className={`${wrap} pb-10 text-[0.82rem] text-white/50`}>
          Content and photos from the masjid&rsquo;s{" "}
          <a href={youth.sourceUrl} {...ext} className="font-semibold text-white/80 hover:underline">
            ICC Youth page
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
