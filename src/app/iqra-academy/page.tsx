import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { IconArrowRight, IconBook2, IconBriefcase2, IconCalendarWeek, IconMail, IconPhone, IconSchool } from "@tabler/icons-react"

import { fullTime, hiring, iqra, sunday } from "@/lib/iqra-data"
import { BlurFade } from "@/components/ui/blur-fade"
import { CardGlow } from "@/components/site/card-glow"
import { GridPattern } from "@/components/ui/grid-pattern"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Iqra Academy",
  alternates: { canonical: "/iqra-academy" },
  description: "Iqra Academy at the Islamic Center of Cary: a K–8 full-time Islamic school and a Sunday school for children 5 and up.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

const PROGRAMS = [
  {
    href: "/iqra-academy/sunday-school",
    Icon: IconCalendarWeek,
    title: "Sunday school",
    cta: "See the Sunday school",
    image: sunday.image,
    alt: sunday.imageAlt,
    lead: "Quran, Islamic studies and community every Sunday morning.",
    facts: [`Ages 5 and up`, `Sundays, ${sunday.classTimes}`, `${sunday.firstDay} to ${sunday.lastDay}`, `From $${sunday.fees[0].tuition} a year, books included`],
  },
  {
    href: "/iqra-academy/full-time-school",
    Icon: IconSchool,
    title: "Full-time school",
    cta: "See the full-time school",
    image: "/media/iqra/fulltime-photo.webp",
    alt: "Students working at their desks with a teacher at Iqra Academy",
    lead: "A complete school day: core subjects, Islam, Hifz and Arabic.",
    facts: [fullTime.grades, "North Carolina Standard Course of Study", "Khan Academy with certified teachers in every class", fullTime.financialAid],
  },
]

export default function IqraHome() {
  return (
    <>
      {/* School notebook: faint grid lines (Magic UI Grid Pattern) behind the title, fading out
          towards the bottom and the left so the words stay clean */}
      <div aria-hidden className="fx pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] [mask-image:radial-gradient(ellipse_70%_80%_at_70%_20%,black_20%,transparent_75%)]">
        <GridPattern width={34} height={34} className="fill-primary/5 stroke-primary/15" squares={[[22, 2], [25, 4], [19, 6], [28, 7], [23, 9], [31, 3]]} />
      </div>
      <section aria-labelledby="iqra-title" className={`${wrap} fx-grid grid items-center gap-10 pt-10 pb-12 md:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]`}>
        <BlurFade>
          <h1 id="iqra-title" className="max-w-[18ch] text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-[var(--i-ink)]">
            <AnimatedTitle>{"Islamic education that grows with your child"}</AnimatedTitle>
          </h1>
          <p className="mt-5 max-w-[58ch] text-[1.12rem] text-muted-foreground">
            Iqra Academy offers two ways to learn at the Islamic Center of Cary: a Sunday school for children 5 and up, and a full-time K–8 school that brings core subjects, Islamic studies, Hifz and Arabic together.
          </p>
        </BlurFade>
        {/* Two class photos, laid together: a large one and a smaller one overlapping its lower
            corner, both with rounded corners and a white frame like the cards on this page. */}
        <div aria-hidden className="fx relative mx-auto hidden w-full max-w-[480px] pb-10 sm:block lg:pb-14">
          <span className="relative ml-auto block aspect-[4/3] w-[88%] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(16,24,40,.45)] ring-[6px] ring-white">
            <Image src="/media/iqra/hifz-photo.webp" alt="" fill sizes="(max-width: 1024px) 80vw, 420px" className="object-cover" />
          </span>
          <span className="absolute bottom-0 left-0 block aspect-[4/3] w-[52%] overflow-hidden rounded-[22px] shadow-[0_24px_50px_-24px_rgba(16,24,40,.5)] ring-[6px] ring-white">
            {/* students at their laptops, taken from the photo on the school's own flyer */}
            <span className="absolute inset-0 bg-no-repeat" style={{ backgroundImage: "url(/media/iqra/fulltime.webp)", backgroundSize: "212% auto", backgroundPosition: "7% 52%" }} />
          </span>
        </div>
      </section>

      <section aria-label="Programs" className={`${wrap} grid gap-4 pb-[clamp(48px,6vw,80px)] md:grid-cols-2`}>
        {PROGRAMS.map(({ href, Icon, title, image, alt, lead, facts, cta }) => (
          <div key={href} className="relative rounded-[30px] border border-[var(--sand-line)] p-1.5">
            <Link href={href} className="card-elevate group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white focus-visible:outline-3 focus-visible:outline-offset-2">
              <CardGlow />
              <div className="relative aspect-[16/9] overflow-hidden bg-[var(--mint)]">
                <Image src={image} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <span className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[var(--mint)] text-primary">
                    <Icon aria-hidden className="size-6" stroke={1.6} />
                  </span>
                  <h2 className="text-[1.8rem] font-extrabold tracking-[-0.03em]">{title}</h2>
                </span>
                <p className="mt-3 text-[1.05rem] text-muted-foreground">{lead}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {facts.map((f) => (
                    <li key={f} className="rounded-xl bg-[var(--i-paper)] px-3.5 py-2.5 text-[0.94rem] font-medium">
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
                  {cta} <IconArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </section>

      <section aria-labelledby="contact-title" className="bg-[var(--sand)] py-[clamp(48px,6vw,80px)]">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1fr_1fr]`}>
          <div>
            <h2 id="contact-title" className="text-[clamp(1.7rem,3vw,2.4rem)] leading-tight font-extrabold tracking-[-0.03em]">
              Questions? Talk to the school
            </h2>
            <a href={`mailto:${iqra.email}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              <IconMail aria-hidden className="size-5" stroke={1.7} /> {iqra.email}
            </a>
          </div>
          <div className="card-elevate rounded-3xl bg-white p-6">
            <CardGlow />
            <p className="flex items-center gap-2 font-bold">
              <IconCalendarWeek aria-hidden className="size-5 text-primary" stroke={1.7} /> Sunday school
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {sunday.contacts.map((c) => (
                <li key={c.tel}>
                  <a href={`tel:${c.tel}`} className="flex items-center justify-between gap-3 rounded-xl px-1 py-1 hover:bg-[var(--i-paper)]">
                    <span>
                      <b className="block">{c.name}</b>
                      <span className="text-[0.88rem] text-muted-foreground">{c.role}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.92rem] font-semibold whitespace-nowrap text-primary">
                      <IconPhone aria-hidden className="size-4" /> {c.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-elevate rounded-3xl bg-white p-6">
            <CardGlow />
            <p className="flex items-center gap-2 font-bold">
              <IconBook2 aria-hidden className="size-5 text-primary" stroke={1.7} /> Full-time school
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a href={`tel:${fullTime.admin.tel}`} className="flex items-center justify-between gap-3 rounded-xl px-1 py-1 hover:bg-[var(--i-paper)]">
                  <span>
                    <b className="block">{fullTime.admin.name}</b>
                    <span className="text-[0.88rem] text-muted-foreground">School administration</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.92rem] font-semibold whitespace-nowrap text-primary">
                    <IconPhone aria-hidden className="size-4" /> {fullTime.admin.phone}
                  </span>
                </a>
              </li>
              <li>
                <a href="tel:+19196945360" className="flex items-center justify-between gap-3 rounded-xl px-1 py-1 hover:bg-[var(--i-paper)]">
                  <span>
                    <b className="block">{fullTime.team[0].name}</b>
                    <span className="text-[0.88rem] text-muted-foreground">Principal</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.92rem] font-semibold whitespace-nowrap text-primary">
                    <IconPhone aria-hidden className="size-4" /> {fullTime.team[0].phone}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="hire-title" className={`${wrap} py-[clamp(40px,5vw,64px)]`}>
        <Link
          href="/iqra-academy/full-time-school#careers"
          className="group flex flex-col items-start gap-4 rounded-[28px] bg-primary p-7 text-white sm:flex-row sm:items-center sm:justify-between md:p-9"
        >
          <span className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15">
              <IconBriefcase2 aria-hidden className="size-6" stroke={1.6} />
            </span>
            <span>
              <span id="hire-title" className="block text-[1.4rem] font-extrabold tracking-[-0.02em]">
                Iqra Academy is hiring
              </span>
              <span className="text-white/80">
                {hiring.position}, {hiring.grades.toLowerCase()}
              </span>
            </span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-primary">
            See the role <IconArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </section>
    </>
  )
}
