import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiYoutube } from "@icons-pack/react-simple-icons"
import { IconArrowRight, IconArrowUpRight, IconFileText } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BlurFade } from "@/components/ui/blur-fade"
import { about } from "@/lib/about-data"
import { imam } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "About us",
  alternates: { canonical: "/about" },
  description: "The story of the Islamic Center of Cary since 2004: our mission, leadership, governance, weekly programs and the building of the masjid.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]"
const ext = { target: "_blank", rel: "noreferrer" } as const
const SECTIONS = [
  { id: "story", label: "Our story" },
  { id: "mission", label: "Mission" },
  { id: "imam", label: "Imam" },
  { id: "leadership", label: "Leadership" },
  { id: "programs", label: "Weekly programs" },
  { id: "building", label: "The building" },
]

export default function AboutPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Intro */}
        <section aria-labelledby="page-title" className={`${wrap} pt-6 md:pt-10`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">About us</span>
          </nav>
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
            <BlurFade>
              <h1 id="page-title" className="max-w-[14ch] text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
                A place of worship for Cary since 2004
              </h1>
            </BlurFade>
            <p className="max-w-[48ch] text-[1.1rem] leading-relaxed text-muted-foreground lg:pb-2">{about.background[0]}</p>
          </div>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[32px] sm:aspect-[21/9]">
            <Image src={about.photo} alt={about.photoAlt} fill priority sizes="(max-width: 1500px) 100vw, 1500px" className="object-cover object-[50%_45%]" />
          </div>
        </section>

        {/* On this page */}
        <nav aria-label="On this page" className={`${wrap} sticky top-[72px] z-20 mt-6`}>
          <ul className="flex gap-1.5 overflow-x-auto rounded-full border bg-white/90 p-1.5 backdrop-blur-md [scrollbar-width:none] sm:w-fit">
            {SECTIONS.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-flex min-h-10 items-center rounded-full px-4 text-[0.95rem] font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Story */}
        <section id="story" aria-labelledby="story-title" className={`${wrap} grid scroll-mt-36 gap-8 py-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <h2 id="story-title" className={H2}>
            Our story
          </h2>
          <div className="flex flex-col gap-5 text-[1.12rem] leading-relaxed">
            {about.background.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-semibold">{about.invite}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/revert-and-interfaith#visit" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-white hover:bg-primary/90">
                Schedule a visit <IconArrowRight aria-hidden className="size-5" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border bg-white px-5 font-semibold hover:border-primary">
                Contact us
              </Link>
            </div>
          </div>
        </section>

        {/* Mission and governance */}
        <section id="mission" aria-labelledby="mission-title" className="scroll-mt-36 bg-sand py-[clamp(48px,6vw,96px)]">
          <div className={wrap}>
            <h2 id="mission-title" className={H2}>
              Our mission
            </h2>
            <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {about.mission.map((m, i) => (
                <li key={m.title} className="border-t border-foreground/15 pt-5">
                  <span className="text-[0.95rem] font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 text-[1.3rem] font-bold tracking-[-0.02em]">{m.title}</h3>
                  <p className="mt-2 text-muted-foreground">{m.text}</p>
                </li>
              ))}
              <li className="border-t border-foreground/15 pt-5">
                <span className="text-[0.95rem] font-bold text-primary">Governance</span>
                <p className="mt-2 text-muted-foreground">{about.governance.text}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {about.governance.docs.map((d) => (
                    <li key={d.href}>
                      <a href={d.href} {...ext} className="inline-flex items-start gap-2 font-semibold text-primary hover:underline">
                        <IconFileText aria-hidden className="mt-0.5 size-5 shrink-0" stroke={1.7} /> {d.label} (PDF)
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ol>
          </div>
        </section>

        {/* Imam's corner */}
        <section id="imam" aria-labelledby="imam-title" className={`${wrap} grid scroll-mt-36 gap-8 pt-[clamp(48px,6vw,96px)] md:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] md:gap-14`}>
          <Image src={imam.photo} alt={imam.name} width={800} height={749} sizes="(max-width: 768px) 100vw, 30vw" className="w-full max-w-[420px] rounded-[28px] object-cover" />
          <div>
            <h2 id="imam-title" className={H2}>
              Imam&rsquo;s corner
            </h2>
            <p className="mt-2 text-[1.1rem] font-semibold text-primary">{imam.name}</p>
            <div className="mt-5 flex flex-col gap-4 text-[1.05rem] leading-relaxed">
              {imam.bio.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership: details live on the Contact page */}
        <section id="leadership" aria-labelledby="lead-title" className={`${wrap} scroll-mt-36 py-[clamp(48px,6vw,96px)]`}>
          <div className="flex flex-col gap-6 rounded-[28px] border bg-white p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h2 id="lead-title" className={H2}>
                Masjid leadership
              </h2>
              <p className="mt-3 max-w-[60ch] text-[1.05rem] text-muted-foreground">
                The masjid is led by its Ameer, with the Imam guiding religious affairs and teams for finance and operations. Their phone numbers and emails are on the Contact page.
              </p>
            </div>
            <Link href="/contact#people-title" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary/90">
              Meet the team <IconArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
        </section>

        {/* Weekly programs */}
        <section id="programs" aria-labelledby="programs-title" className="scroll-mt-36 bg-night py-[clamp(48px,6vw,96px)] text-white">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="programs-title" className={H2}>
                Every week at the masjid
              </h2>
              <Link href="/events" className="inline-flex items-center gap-2 font-semibold text-[#9fe3cf] hover:underline">
                Upcoming events <IconArrowRight aria-hidden className="size-5" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {about.programs.map((pr) => {
                const inner = (
                  <>
                    <span className="font-semibold">{pr.title}</span>
                    <span className="text-[0.95rem] text-white/60">{pr.when}</span>
                  </>
                )
                return (
                  <li key={pr.title} className="border-b border-white/12">
                    {pr.href ? (
                      <Link href={pr.href} className="flex flex-col gap-0.5 py-4 hover:text-[#9fe3cf]">
                        {inner}
                      </Link>
                    ) : (
                      <p className="flex flex-col gap-0.5 py-4">{inner}</p>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* Building */}
        <section id="building" aria-labelledby="building-title" className={`${wrap} scroll-mt-36 py-[clamp(48px,6vw,96px)]`}>
          <h2 id="building-title" className={H2}>
            Building our masjid
          </h2>
          <p className="mt-3 max-w-[60ch] text-[1.05rem] text-muted-foreground">From the 2020 fundraising appeal to the finished prayer hall. Watch on YouTube.</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {about.videos.map((v) => (
              <li key={v.id}>
                <a href={`https://www.youtube.com/watch?v=${v.id}`} {...ext} className="group block">
                  <span className="relative block aspect-video overflow-hidden rounded-[22px] bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute inset-0 grid place-items-center bg-black/15 transition-colors group-hover:bg-black/5">
                      <span className="grid size-14 place-items-center rounded-full bg-white shadow-lg">
                        <SiYoutube aria-hidden size={26} color="default" />
                      </span>
                    </span>
                  </span>
                  <span className="mt-3 block text-[0.9rem] font-bold text-primary">{v.year}</span>
                  <span className="block font-semibold group-hover:underline">
                    {v.title}
                    <span className="sr-only"> (opens YouTube in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* Get involved */}
        <section aria-label="Get involved" className={`${wrap} pb-[clamp(48px,6vw,96px)]`}>
          <div className="grid gap-px overflow-hidden rounded-[28px] border bg-border md:grid-cols-3">
            {[
              { title: "Give", text: "Support the masjid with zakat, sadaqah or a gift to a program.", href: "/donate", cta: "Donate" },
              { title: "Volunteer", text: "Lend your time and skills, from Ramadan nights to Sunday school.", href: "/volunteer", cta: "Sign up" },
              { title: "Visit", text: "Everyone is welcome. Tours run on Saturday afternoons.", href: "/revert-and-interfaith#visit", cta: "Schedule a visit" },
            ].map((c) => (
              <Link key={c.title} href={c.href} className="group flex flex-col gap-3 bg-white p-7 hover:bg-mint/50">
                <span className="text-[1.5rem] font-extrabold tracking-[-0.02em]">{c.title}</span>
                <span className="text-muted-foreground">{c.text}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-primary">
                  {c.cta} <IconArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[0.82rem] text-soft">
            From the masjid&rsquo;s{" "}
            <a href={about.sources.about} {...ext} className="font-semibold text-primary hover:underline">
              About Us
            </a>
            ,{" "}
            <a href={about.sources.programs} {...ext} className="font-semibold text-primary hover:underline">
              Key Programs
            </a>{" "}
            and{" "}
            <a href={about.sources.pictures} {...ext} className="inline-flex items-center gap-0.5 font-semibold text-primary hover:underline">
              Pictures <IconArrowUpRight aria-hidden className="size-3.5" />
            </a>{" "}
            pages.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
