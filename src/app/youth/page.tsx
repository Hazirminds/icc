import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiInstagram, SiWhatsapp } from "@icons-pack/react-simple-icons"
import { IconArrowRight, IconArrowUpRight, IconMail } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { EventCard } from "@/components/site/event-card"
import { BlurFade } from "@/components/ui/blur-fade"
import { events } from "@/lib/events-data"
import { youth } from "@/lib/youth-data"

export const metadata: Metadata = {
  title: "ICC Youth · Islamic Center of Cary",
  description: "ICC Youth: halaqahs, socials, volunteering, mentorship and college and career help for brothers and sisters aged 13 and up at the Islamic Center of Cary.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
// The youth brand colour, from the ICC Youth logo.
const TEAL = "#0098b3"

const recent = events.filter((e) => e.categories.includes("youth")).slice(0, 4)
const ext = { target: "_blank", rel: "noreferrer" } as const

export default function YouthPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Intro: black, like the youth logo */}
        <section aria-labelledby="page-title" className="bg-black text-white">
          <div className={`${wrap} grid items-center gap-10 py-[clamp(48px,7vw,104px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]`}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-[0.88rem] text-white/60">
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
                <span aria-hidden className="px-1.5">/</span>
                <span aria-current="page">ICC Youth</span>
              </nav>
              <BlurFade>
                <h1 id="page-title" className="max-w-[13ch] text-[clamp(2.8rem,6.6vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
                  A home for the youth of our community.
                </h1>
                <p className="mt-6 max-w-[52ch] text-[1.12rem] leading-relaxed text-white/75">
                  Halaqahs, socials, sports, volunteering and mentorship for {youth.ages.toLowerCase()} at the Islamic Center of Cary.
                </p>
              </BlurFade>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={youth.whatsapp} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full px-6 font-semibold text-black transition-opacity hover:opacity-90" style={{ background: TEAL }}>
                  <SiWhatsapp aria-hidden size={20} /> Join the WhatsApp group
                </a>
                <a href={youth.instagram.href} {...ext} className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/25 px-6 font-semibold transition-colors hover:border-white/60">
                  <SiInstagram aria-hidden size={18} /> {youth.instagram.handle}
                </a>
              </div>
            </div>
            <Image src={youth.logo} alt="ICC Youth logo" width={520} height={571} priority className="mx-auto w-[min(300px,70vw)] lg:w-full lg:max-w-[380px]" />
          </div>
        </section>

        {/* Mission and vision */}
        <section aria-label="Mission and vision" className={`${wrap} grid gap-10 border-b py-[clamp(48px,6vw,88px)] md:grid-cols-2 md:gap-16`}>
          {[
            { label: "Mission", text: youth.mission },
            { label: "Vision", text: youth.vision },
          ].map((m) => (
            <div key={m.label}>
              <h2 className="text-[1rem] font-bold" style={{ color: TEAL }}>
                {m.label}
              </h2>
              <p className="mt-3 text-[clamp(1.35rem,2.2vw,1.8rem)] leading-[1.3] font-semibold tracking-[-0.02em]">{m.text}</p>
            </div>
          ))}
        </section>

        {/* Programs */}
        <section aria-labelledby="programs-title" className={`${wrap} py-[clamp(48px,6vw,88px)]`}>
          <h2 id="programs-title" className={H2}>
            What we do
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {youth.programs.map((g) => (
              <div key={g.group}>
                <h3 className="border-b-2 pb-3 text-[1.15rem] font-bold" style={{ borderColor: TEAL }}>
                  {g.group}
                </h3>
                <dl className="divide-y">
                  {g.items.map((it) => (
                    <div key={it.title} className="py-4">
                      <dt className="font-semibold">{it.title}</dt>
                      <dd className="mt-0.5 text-[0.95rem] text-muted-foreground">{it.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <a href={`mailto:${youth.email}?subject=Interested in ICC Youth`} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Interested? Email the youth team <IconArrowRight aria-hidden className="size-5" />
          </a>
        </section>

        {/* Recent events */}
        <section aria-labelledby="events-title" className="bg-muted/60 py-[clamp(48px,6vw,88px)]">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="events-title" className={H2}>
                Recent youth events
              </h2>
              <Link href="/events?category=youth" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                All youth events <IconArrowRight aria-hidden className="size-5" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recent.map((e, i) => (
                <li key={e.id}>
                  <EventCard event={e} priority={i < 2} />
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.95rem] text-muted-foreground">
              See the photos:{" "}
              {youth.albums.map((a, i) => (
                <span key={a.href}>
                  {i > 0 && " and "}
                  <a href={a.href} {...ext} className="font-semibold text-primary hover:underline">
                    {a.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>

        {/* Resources, support, contact */}
        <section aria-label="Resources and support" className={`${wrap} grid gap-12 py-[clamp(48px,6vw,88px)] lg:grid-cols-3`}>
          <div>
            <h2 className="text-[1.5rem] font-extrabold tracking-[-0.02em]">College and career planning</h2>
            <p className="mt-2 text-muted-foreground">{youth.resources.text}</p>
            <a href={youth.resources.href} {...ext} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              Open the resource folder <IconArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
          <div>
            <h2 className="text-[1.5rem] font-extrabold tracking-[-0.02em]">Support ICC Youth</h2>
            <p className="mt-2 text-muted-foreground">{youth.donate.text}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a href={youth.donate.href} {...ext} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                Donate to ICC Youth <IconArrowUpRight aria-hidden className="size-4" />
              </a>
              <a href={youth.aidFund} {...ext} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                IAC Youth aid fund <IconArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-[1.5rem] font-extrabold tracking-[-0.02em]">Talk to us</h2>
            <ul className="mt-3 flex flex-col gap-2.5">
              <li>
                <a href={`mailto:${youth.email}`} className="inline-flex items-center gap-2.5 hover:underline">
                  <IconMail aria-hidden className="size-5 text-primary" stroke={1.7} /> {youth.email}
                </a>
              </li>
              <li>
                <a href={youth.instagram.href} {...ext} className="inline-flex items-center gap-2.5 hover:underline">
                  <SiInstagram aria-hidden size={18} color="default" /> {youth.instagram.handle} on Instagram
                </a>
              </li>
              <li>
                <a href={youth.whatsapp} {...ext} className="inline-flex items-center gap-2.5 hover:underline">
                  <SiWhatsapp aria-hidden size={18} color="default" /> WhatsApp group for updates
                </a>
              </li>
            </ul>
          </div>
        </section>

        <p className={`${wrap} pb-8 text-[0.82rem] text-soft`}>
          Content from the masjid&rsquo;s{" "}
          <a href={youth.sourceUrl} {...ext} className="font-semibold text-primary hover:underline">
            ICC Youth page
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
