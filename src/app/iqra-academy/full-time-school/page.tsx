import type { Metadata } from "next"
import Image from "next/image"
import { IconArrowUpRight, IconBook, IconBuildingCommunity, IconCalculator, IconDeviceLaptop, IconLanguage, IconMail, IconPhone, IconQuote, IconStar } from "@tabler/icons-react"

import { fullTime, hiring } from "@/lib/iqra-data"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Iqra Academy Full-time School (K–8)",
  alternates: { canonical: "/iqra-academy/full-time-school" },
  description: "A K–8 full-time Islamic school at the Islamic Center of Cary: core subjects, Islamic studies, Hifz and Arabic.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]"
const SUBJECT_ICONS = [IconCalculator, IconBook, IconStar, IconLanguage]

const initials = (n: string) =>
  n
    .replace(/^(Sr\.|Br\.|Imam|Shaikh)\s+/, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)

export default function FullTimeSchool() {
  return (
    <>
      {/* Intro */}
      <section aria-labelledby="ft-title" className={`${wrap} grid items-center gap-10 pt-10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-14`}>
        <BlurFade>
          <p className="text-[1rem] font-semibold text-[var(--i-gold)]">Full-time Islamic school, {fullTime.grades}</p>
          <h1 id="ft-title" className="mt-2 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            <AnimatedTitle>{"Strong in school. Strong in Deen."}</AnimatedTitle>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[1.08rem] leading-relaxed text-muted-foreground">{fullTime.intro}</p>
          <p className="mt-4 text-[1rem] font-semibold">{fullTime.goalLead}</p>
          <ul className="mt-2 grid max-w-[60ch] gap-2 sm:grid-cols-2">
            {fullTime.goalPoints.map((pt) => (
              <li key={pt} className="flex gap-2.5 text-[0.98rem] leading-snug">
                <IconStar aria-hidden className="mt-0.5 size-5 shrink-0 text-[var(--i-gold)]" stroke={1.8} />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={fullTime.registerUrl} target="_blank" rel="noreferrer" className="rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-4">
              <Button tabIndex={-1} className="h-14 px-7 text-[1.02rem] font-semibold text-white hover:opacity-90" style={{ background: "var(--primary)", borderRadius: "16px" }}>
                <span className="flex items-center gap-2">
                  Register a student <IconArrowUpRight aria-hidden className="size-5" />
                </span>
              </Button>
            </a>
            <span className="rounded-full bg-[var(--i-gold-soft)] px-4 py-1.5 text-[0.92rem] font-semibold text-[#4a3a0c]">{fullTime.financialAid}</span>
          </div>
        </BlurFade>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-calm">
            <Image src="/media/iqra/fulltime-photo.webp" alt="Students working on laptops in class" fill priority sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
          </div>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[24px] shadow-calm">
            <Image src="/media/iqra/hifz-photo.webp" alt="A teacher with students and copies of the Quran on the table" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section aria-labelledby="subj-title" className="bg-[var(--sand)] py-[clamp(48px,6vw,80px)]">
        <div className={wrap}>
          <h2 id="subj-title" className={H2}>
            Four parts of every school day
          </h2>
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {fullTime.subjects.map((s, i) => {
              const Icon = SUBJECT_ICONS[i]
              return (
                <li key={s.title} className="relative rounded-[26px] border border-[var(--sand-line)] p-1.5">
                  <div className="relative h-full rounded-[20px] bg-white p-6">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[var(--mint)] text-primary">
                      <Icon aria-hidden className="size-6" stroke={1.6} />
                    </span>
                    <p className="mt-4 text-[1.4rem] font-extrabold tracking-[-0.02em]">{s.title}</p>
                    <p className="text-[0.85rem] font-semibold text-[var(--i-gold)]">{fullTime.grades}</p>
                    <p className="mt-2 text-[0.98rem] text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="mt-2.5 grid gap-2.5 md:grid-cols-2">
            <div className="flex gap-4 rounded-[24px] bg-white p-6">
              <IconDeviceLaptop aria-hidden className="size-8 shrink-0 text-primary" stroke={1.5} />
              <div>
                <p className="text-[1.1rem] font-bold">How children learn</p>
                <p className="mt-1 text-muted-foreground">{fullTime.method}</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-[24px] bg-white p-6">
              <IconBuildingCommunity aria-hidden className="size-8 shrink-0 text-primary" stroke={1.5} />
              <div>
                <p className="text-[1.1rem] font-bold">Where they learn</p>
                <p className="mt-1 text-muted-foreground">{fullTime.facilities}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-title" className={`${wrap} py-[clamp(48px,6vw,80px)]`}>
        <h2 id="team-title" className={H2}>
          The people who lead the school
        </h2>
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {fullTime.team.map((p) => (
            <li key={p.name} className="rounded-[24px] border border-[var(--sand-line)] bg-white p-6">
              <Avatar className="size-14">
                <AvatarFallback className="bg-primary text-[1.1rem] font-bold text-white">{initials(p.name)}</AvatarFallback>
              </Avatar>
              <p className="mt-4 text-[1.15rem] font-bold">{p.name}</p>
              <p className="text-[0.92rem] font-semibold text-[var(--i-gold)]">{p.role}</p>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">{p.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.98rem] text-muted-foreground">
          <b className="text-[var(--i-ink)]">Guidance committee:</b> {fullTime.guidance.join(", ")}.
        </p>

        <div className="mt-8 grid gap-2.5 md:grid-cols-2">
          <div className="rounded-[24px] bg-[var(--i-paper)] p-6">
            <p className="font-bold">Enrollment</p>
            <p className="mt-1 text-muted-foreground">{fullTime.enrollment}</p>
            <a href={fullTime.registerUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
              Open the registration form <IconArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
          <div className="rounded-[24px] bg-[var(--i-paper)] p-6">
            <p className="font-bold">School administration</p>
            <a href={`tel:${fullTime.admin.tel}`} className="mt-1 inline-flex items-center gap-2 hover:underline">
              <IconPhone aria-hidden className="size-4 text-primary" /> {fullTime.admin.name}, {fullTime.admin.phone}
            </a>
            <br />
            <a href="tel:+19196945360" className="mt-1 inline-flex items-center gap-2 hover:underline">
              <IconPhone aria-hidden className="size-4 text-primary" /> {fullTime.team[0].name} (Principal), {fullTime.team[0].phone}
            </a>
          </div>
        </div>

        <Accordion className="mt-8 rounded-[22px] border border-[var(--sand-line)] bg-white px-5">
          <AccordionItem value="letter">
            <AccordionTrigger className="py-4 text-[1.05rem] font-semibold">
              <span className="flex items-center gap-2">
                <IconQuote aria-hidden className="size-5 text-[var(--i-gold)]" stroke={1.6} /> Read the letter to parents from the school administration
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex max-w-[72ch] flex-col gap-3 pb-3 text-[1rem] leading-relaxed text-muted-foreground">
                {fullTime.letter.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <p className="font-semibold text-[var(--i-ink)]">Iqra Full-time School Administration</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Careers */}
      <section id="careers" aria-labelledby="careers-title" className="scroll-mt-24 bg-primary py-[clamp(48px,6vw,80px)] text-white">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]`}>
          <div>
            <p className="font-semibold text-[var(--i-gold-soft)]">Careers</p>
            <h2 id="careers-title" className="mt-1 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
              {hiring.position}
            </h2>
            <p className="mt-3 text-white/80">
              {hiring.grades}, {hiring.location}. Starts {hiring.start}.
            </p>
            <p className="mt-4 max-w-[48ch] text-white/85">{hiring.about}</p>
            <a href={`mailto:${hiring.applyEmail}?subject=${encodeURIComponent("Application: " + hiring.position)}`} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-primary">
              <IconMail aria-hidden className="size-5" stroke={1.7} /> Apply by email
            </a>
            <p className="mt-2 text-[0.88rem] text-white/70">Send your resume and cover letter to {hiring.applyEmail}</p>
          </div>
          <div className="grid gap-2.5 md:grid-cols-2">
            {[
              { title: "What you’ll do", list: hiring.duties },
              { title: "What we’re looking for", list: hiring.requirements },
            ].map((b) => (
              <div key={b.title} className="rounded-[24px] bg-white/8 p-6">
                <p className="text-[1.1rem] font-bold">{b.title}</p>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-white/85 marker:text-[var(--i-gold)]">
                  {b.list.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-[24px] bg-white/8 p-6 md:col-span-2">
              <p className="text-[1.1rem] font-bold">Why work with us</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {hiring.why.map((w) => (
                  <li key={w} className="rounded-xl bg-white/8 px-3.5 py-2.5 text-white/90">
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <p className={`${wrap} py-6 text-[0.82rem] text-muted-foreground`}>
        Details from the masjid&rsquo;s{" "}
        <a href={fullTime.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
          full-time school page
        </a>
        , the enrollment poster and the{" "}
        <a href={hiring.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
          hiring post
        </a>
        .
      </p>
    </>
  )
}
