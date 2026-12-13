import type { Metadata } from "next"
import Image from "next/image"
import { IconArrowUpRight, IconCake, IconCalendarEvent, IconClockHour10, IconDoorExit, IconFileCertificate, IconMail, IconPhone } from "@tabler/icons-react"

import { iqra, sunday } from "@/lib/iqra-data"
import { FeeCalculator } from "@/components/iqra/fee-calculator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Iqra Sunday School 2026–27",
  alternates: { canonical: "/iqra-academy/sunday-school" },
  description: "Iqra Academy Sunday School at the Islamic Center of Cary: dates, class times, tuition and how to register.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]"

export default function SundaySchool() {
  const register = (
    <a href={sunday.registerUrl} target="_blank" rel="noreferrer" className="rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-4">
      <Button tabIndex={-1} className="h-14 px-7 text-[1.02rem] font-semibold text-white hover:opacity-90" style={{ background: "var(--primary)", borderRadius: "16px" }}>
        <span className="flex items-center gap-2">
          Register for {sunday.year} <IconArrowUpRight aria-hidden className="size-5" />
        </span>
      </Button>
    </a>
  )

  return (
    <>
      {/* Intro */}
      <section aria-labelledby="ss-title" className={`${wrap} grid items-center gap-10 pt-10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-14`}>
        <BlurFade>
          <p className="text-[1rem] font-semibold text-[var(--i-gold)]">Sunday school {sunday.year}</p>
          <h1 id="ss-title" className="mt-2 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            <AnimatedTitle>{"Sunday mornings of Quran, Deen and friendship"}</AnimatedTitle>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[1.08rem] leading-relaxed text-muted-foreground">{sunday.welcome}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {register}
            <span className="text-[0.92rem] text-muted-foreground">{sunday.scholarship}</span>
          </div>
        </BlurFade>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] shadow-calm">
          <Image src={sunday.image} alt={sunday.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      {/* Key facts */}
      <section aria-label="Key facts" className={`${wrap} pb-[clamp(48px,6vw,80px)]`}>
        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: IconCake, label: "Who can join", value: "Children 5 and up", note: sunday.eligibility },
            { Icon: IconCalendarEvent, label: "School year", value: `${sunday.firstDay.replace(", 2026", "")} to ${sunday.lastDay.replace(", 2027", "")}`, note: `First day ${sunday.firstDay}, last day ${sunday.lastDay}.` },
            { Icon: IconClockHour10, label: "Class times", value: sunday.classTimes, note: "Every Sunday except holidays." },
            { Icon: IconDoorExit, label: "Pickup", value: "By 1:45 pm", note: "Dismissal is at 1:45 pm, after Zuhr." },
          ].map(({ Icon, label, value, note }) => (
            <li key={label} className="rounded-[22px] border border-[var(--sand-line)] bg-white p-5">
              <Icon aria-hidden className="size-7 text-primary" stroke={1.5} />
              <p className="mt-3 text-[0.9rem] text-muted-foreground">{label}</p>
              <p className="text-[1.25rem] leading-snug font-bold">{value}</p>
              <p className="mt-1 text-[0.88rem] text-muted-foreground">{note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Tuition */}
      <section aria-labelledby="fees-title" className="bg-[var(--sand)] py-[clamp(48px,6vw,80px)]">
        <div className={wrap}>
          <h2 id="fees-title" className={H2}>
            Tuition
          </h2>
          <p className="mt-2 mb-7 max-w-[60ch] text-muted-foreground">Families with more children pay less per child. Pay once for the year, or monthly from September to May.</p>
          <FeeCalculator />
        </div>
      </section>

      {/* How to register */}
      <section aria-labelledby="reg-title" className={`${wrap} py-[clamp(48px,6vw,80px)]`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="reg-title" className={H2}>
              How to register
            </h2>
            <p className="mt-2 max-w-[60ch] text-muted-foreground">Registration takes place on the masjid&rsquo;s membership site in three short pages.</p>
          </div>
          {register}
        </div>
        <ol className="mt-8 grid gap-2.5 lg:grid-cols-3">
          {sunday.registrationSteps.map((s, i) => (
            <li key={s.title} className="rounded-[24px] border border-[var(--sand-line)] bg-white p-6">
              <span className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
                <span className="text-[1.2rem] font-bold">{s.title}</span>
              </span>
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[0.96rem] text-muted-foreground marker:text-[var(--i-gold)]">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Rules and waiver */}
      <section aria-labelledby="rules-title" className="bg-white py-[clamp(48px,6vw,80px)]">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]`}>
          <div>
            <h2 id="rules-title" className={H2}>
              School rules
            </h2>
            <p className="mt-2 text-muted-foreground">Parents are asked to read and follow these rules.</p>
            <Accordion className="mt-6 rounded-[22px] border border-[var(--sand-line)] px-5">
              {sunday.rules.map((r) => (
                <AccordionItem key={r.title} value={r.title}>
                  <AccordionTrigger className="py-4 text-[1.05rem] font-semibold">{r.title}</AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex list-disc flex-col gap-1.5 pb-2 pl-5 text-[0.98rem] text-muted-foreground marker:text-[var(--i-gold)]">
                      {r.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div>
            <h2 className={H2}>Waiver</h2>
            <p className="mt-2 text-muted-foreground">You accept the waiver when you register. In short:</p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {sunday.waiverSummary.map((w) => (
                <li key={w.title} className="rounded-[20px] bg-[var(--i-paper)] p-4">
                  <p className="font-semibold">{w.title}</p>
                  <p className="text-[0.94rem] text-muted-foreground">{w.text}</p>
                </li>
              ))}
            </ul>
            <a href={sunday.waiverUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              <IconFileCertificate aria-hidden className="size-5" stroke={1.6} /> Read the full waiver
            </a>
            <p className="mt-1 text-[0.85rem] text-muted-foreground">{sunday.waiverNote}</p>
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section aria-labelledby="ss-contact" className={`${wrap} py-[clamp(48px,6vw,72px)]`}>
        <h2 id="ss-contact" className={H2}>
          Sunday school contacts
        </h2>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
          {sunday.contacts.map((c) => (
            <a key={c.tel} href={`tel:${c.tel}`} className="flex items-center justify-between gap-3 rounded-[20px] border border-[var(--sand-line)] bg-white p-5 hover:border-primary">
              <span>
                <b className="block text-[1.05rem]">{c.name}</b>
                <span className="text-[0.9rem] text-muted-foreground">{c.role}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                <IconPhone aria-hidden className="size-4" /> {c.phone}
              </span>
            </a>
          ))}
          <a href={`mailto:${iqra.email}`} className="flex items-center justify-between gap-3 rounded-[20px] border border-[var(--sand-line)] bg-white p-5 hover:border-primary">
            <span>
              <b className="block text-[1.05rem]">Email the school</b>
              <span className="text-[0.9rem] text-muted-foreground">{iqra.email}</span>
            </span>
            <IconMail aria-hidden className="size-5 text-primary" stroke={1.7} />
          </a>
        </div>
        <p className="mt-6 text-[0.82rem] text-muted-foreground">
          Details from the masjid&rsquo;s{" "}
          <a href={sunday.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            Sunday school page
          </a>
          , school rules and waiver.
        </p>
      </section>
    </>
  )
}
