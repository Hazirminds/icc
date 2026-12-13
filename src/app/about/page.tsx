import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiYoutube } from "@icons-pack/react-simple-icons"
import { IconArrowRight, IconArrowUpRight, IconBook2, IconBuildingBank, IconChalkboard, IconCircleCheck, IconFileText, IconSchool, IconUsersGroup } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BlurFade } from "@/components/ui/blur-fade"
import { SectionNav } from "@/components/site/section-nav"
import { about } from "@/lib/about-data"
import { imam } from "@/lib/site-data"
import { CardGlow } from "@/components/site/card-glow"
import { ProgressiveBlur } from "@/components/ui/progressive-blur"
import { SectionBackdrop } from "@/components/site/section-backdrop"
import { PageGlow } from "@/components/site/page-glow"
import { ReadingProgress } from "@/components/site/reading-progress"
import { TextReveal } from "@/components/ui/text-reveal"
import { AnimatedTitle } from "@/components/site/animated-title"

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

// An icon for each step of the Imam's journey
const JOURNEY_ICONS = { school: IconSchool, university: IconBuildingBank, teach: IconChalkboard, community: IconUsersGroup, book: IconBook2 }

export default function AboutPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        <ReadingProgress />
        {/* A light, faded photo of the masjid at the top right, behind the title */}
        <div aria-hidden className="fx pointer-events-none absolute inset-x-0 top-0 -z-10 h-[clamp(320px,40vw,520px)] [mask-image:radial-gradient(ellipse_75%_95%_at_85%_0%,black_25%,transparent_75%)]">
          <Image src="/media/masjid-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%] opacity-30 saturate-[.8]" />
        </div>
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
                <AnimatedTitle>{"A place of worship for Cary since 2004"}</AnimatedTitle>
              </h1>
            </BlurFade>
            <p className="max-w-[48ch] text-[1.1rem] leading-relaxed text-muted-foreground lg:pb-2">{about.background[0]}</p>
          </div>
          {/* Cinematic: the musalla photo runs wide, and a Magic UI Progressive Blur softens its lower edge
              under a caption, like the end of a film still. */}
          <figure className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[32px] sm:aspect-[21/9]">
            <Image src={about.photo} alt={about.photoAlt} fill priority sizes="(max-width: 1500px) 100vw, 1500px" className="scale-[1.02] object-cover object-[50%_45%]" />
            <span aria-hidden className="fx absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(12,26,22,.7))]" />
            <div className="fx">
              <ProgressiveBlur height="38%" position="bottom" />
            </div>
            <figcaption className="fx absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-3 p-[clamp(18px,3vw,36px)] text-white">
              <span className="text-[clamp(1.2rem,2.2vw,1.8rem)] leading-tight font-bold">The main musalla</span>
              <span className="text-[0.95rem] text-white/85">1155 W Chatham St, Cary, North Carolina</span>
            </figcaption>
          </figure>
        </section>

        {/* On this page */}
        <div className={`${wrap} sticky top-[90px] z-20 mt-6`}>
          <SectionNav sections={SECTIONS} />
        </div>

        {/* The masjid's spirit in one line, lighting up word by word as you scroll (Magic UI Text Reveal) */}
        <div className="fx">
          <TextReveal className="h-[130vh]">Open to all Muslims, with a focus on Ihsaan: excellence in worship. We invite you to visit us and meet new friends at our masjid.</TextReveal>
        </div>

        {/* Story */}
        <section id="story" aria-labelledby="story-title" className={`${wrap} grid scroll-mt-44 gap-8 py-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <h2 id="story-title" className={H2}>
            Our story
          </h2>
          <div className="flex flex-col gap-5 text-[1.12rem] leading-relaxed">
            {/* The story in five points instead of two long paragraphs */}
            <ul className="grid gap-3 sm:grid-cols-2">
              {about.storyPoints.map((pt, i) => (
                <li key={pt.title} className={`flex gap-3.5 rounded-2xl border bg-white/80 p-4 backdrop-blur-sm ${i === about.storyPoints.length - 1 && about.storyPoints.length % 2 ? "sm:col-span-2" : ""}`}>
                  <IconCircleCheck aria-hidden className="mt-0.5 size-6 shrink-0 text-primary" stroke={1.8} />
                  <span>
                    <b className="block text-[1.05rem]">{pt.title}</b>
                    <span className="text-[0.98rem] leading-snug text-muted-foreground">{pt.text}</span>
                  </span>
                </li>
              ))}
            </ul>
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
        <section id="mission" aria-labelledby="mission-title" className="scroll-mt-44 relative isolate overflow-hidden bg-sand py-[clamp(48px,6vw,96px)]">
          <SectionBackdrop />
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
        <section id="imam" aria-labelledby="imam-title" className={`${wrap} grid scroll-mt-44 gap-8 pt-[clamp(48px,6vw,96px)] md:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] md:gap-14`}>
          <Image src={imam.photo} alt={imam.name} width={800} height={749} sizes="(max-width: 768px) 100vw, 30vw" className="w-full max-w-[420px] rounded-[28px] object-cover" />
          <div>
            <h2 id="imam-title" className={H2}>
              Imam&rsquo;s corner
            </h2>
            <p className="mt-2 text-[1.1rem] font-semibold text-primary">{imam.name}</p>
            {/* His journey as a short timeline: easier to read than five long paragraphs */}
            <ol className="relative mt-6 ml-5 flex flex-col gap-6 pl-[38px]">
              {imam.journey.map((j) => (
                <li key={j.place} className="relative before:absolute before:top-[14px] before:-left-[38px] before:h-[calc(100%+24px)] before:w-0.5 before:bg-primary/20 last:before:hidden">
                  {(() => {
                    const Icon = JOURNEY_ICONS[j.icon as keyof typeof JOURNEY_ICONS]
                    return (
                      <span aria-hidden className="absolute -top-1.5 -left-[57px] grid size-10 place-items-center rounded-full bg-white text-primary shadow-[0_6px_16px_-8px_rgba(16,24,40,.35)] ring-2 ring-primary/25">
                        <Icon className="size-5" stroke={1.7} />
                      </span>
                    )
                  })()}
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <b className="text-[1.12rem]">{j.place}</b>
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[0.82rem] font-semibold text-primary">{j.when}</span>
                  </p>
                  <p className="mt-1 max-w-[62ch] leading-relaxed text-muted-foreground">{j.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[0.92rem] font-semibold">Speaks</span>
              {imam.languages.map((l) => (
                <span key={l} className="rounded-full border bg-white px-3 py-1 text-[0.9rem]">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership: details live on the Contact page */}
        <section id="leadership" aria-labelledby="lead-title" className={`${wrap} scroll-mt-44 py-[clamp(48px,6vw,96px)]`}>
          <div className="card-elevate flex flex-col gap-6 rounded-[28px] border bg-white p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <CardGlow />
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
        <section id="programs" aria-labelledby="programs-title" className="scroll-mt-44 bg-night py-[clamp(48px,6vw,96px)] text-white">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="programs-title" className={H2}>
                Every week at the masjid
              </h2>
              <Link href="/events" className="inline-flex items-center gap-2 font-semibold text-[var(--on-dark)] hover:underline">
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
                      <Link href={pr.href} className="flex flex-col gap-0.5 py-4 hover:text-[var(--on-dark)]">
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
        <section id="building" aria-labelledby="building-title" className={`${wrap} scroll-mt-44 py-[clamp(48px,6vw,96px)]`}>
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
              <Link key={c.title} href={c.href} className="card-elevate group flex flex-col gap-3 bg-white p-7 hover:bg-mint/50">
                <CardGlow />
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
