import type { Metadata } from "next"
import Link from "next/link"
import { SiPaypal, SiVenmo, SiWhatsapp, SiZelle } from "@icons-pack/react-simple-icons"
import { IconArrowRight, IconArrowUpRight, IconHeartHandshake, IconListDetails } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CopyButton } from "@/components/donate/copy-button"
import { DinnerTickets } from "@/components/donate/dinner-tickets"
import { BlurFade } from "@/components/ui/blur-fade"
import { donate } from "@/lib/about-data"
import { CardGlow } from "@/components/site/card-glow"
import { GlareHover } from "@/components/ui/glare-hover"
import { SectionBackdrop } from "@/components/site/section-backdrop"
import { PageGlow } from "@/components/site/page-glow"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Donate",
  alternates: { canonical: "/donate" },
  description: "Give zakat, sadaqah or a gift to a program at the Islamic Center of Cary: online by category, Zelle, Venmo or PayPal. Fundraising dinner tickets.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]"
const ext = { target: "_blank", rel: "noreferrer" } as const
const card = "flex flex-col rounded-[26px] border bg-white p-6 md:p-7"

export default function DonatePage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        {/* Intro */}
        <div className="relative isolate overflow-hidden">
          <section aria-labelledby="page-title" className={`${wrap} grid gap-10 pt-6 pb-[clamp(40px,5vw,72px)] md:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
              <span aria-hidden className="px-1.5">/</span>
              <span aria-current="page">Donate</span>
            </nav>
            <BlurFade>
              <h1 id="page-title" className="max-w-[12ch] text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
                <AnimatedTitle>{"Help build the House of Allah"}</AnimatedTitle>
              </h1>
              <p className="mt-5 max-w-[50ch] text-[1.1rem] leading-relaxed text-muted-foreground">{donate.invite}</p>
            </BlurFade>
          </div>
          {/* Aceternity Glare Hover: a soft gold glare passes over the ayah when the pointer reaches it */}
          <GlareHover background="transparent" color="#ffe27a" opacity={0.3} angle={-40} duration={900} className="fx-glare block !size-auto cursor-default rounded-[28px] shadow-[0_34px_70px_-36px_rgba(12,26,22,.75)]">
          <figure className="rounded-[28px] bg-night p-7 text-white md:p-9">
            <p lang="ar" dir="rtl" className="font-arabic text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.9]">
              {donate.ayah.arabic}
            </p>
            <blockquote className="mt-4 text-[1.05rem] leading-relaxed text-white/85">&ldquo;{donate.ayah.english}&rdquo;</blockquote>
            <figcaption className="mt-3 text-[0.9rem] font-semibold text-[var(--on-dark)]">{donate.ayah.ref}</figcaption>
          </figure>
          </GlareHover>
        </section>
        </div>

        {/* Ways to give */}
        <section id="give" aria-labelledby="give-title" className="scroll-mt-24 relative isolate overflow-hidden bg-sand py-[clamp(48px,6vw,96px)]">
          <SectionBackdrop />
          <div className={wrap}>
            <h2 id="give-title" className={H2}>
              Ways to give
            </h2>
            <div className="mt-8 grid gap-3 lg:grid-cols-3">
              {/* Primary: by category */}
              <a href={donate.byCategory} {...ext} className="card-elevate group flex flex-col justify-between gap-8 rounded-[26px] bg-primary p-7 text-white lg:row-span-2 md:p-9">
                <CardGlow />
                <span>
                  <IconListDetails aria-hidden className="size-9" stroke={1.4} />
                  <span className="mt-5 block text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight font-extrabold tracking-[-0.03em]">Give online by category</span>
                  <span className="mt-3 block text-[1.02rem] text-white/80">Pick a category for your gift on the masjid&rsquo;s secure giving page.</span>
                </span>
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-primary">
                  Donate online <IconArrowUpRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              <div className={`${card} card-elevate`}>
                <CardGlow />
                <span className="flex items-center gap-3">
                  <SiZelle aria-hidden size={26} color="default" />
                  <span className="text-[1.3rem] font-bold">Zelle</span>
                </span>
                <p className="mt-2 text-muted-foreground">Free bank-to-bank transfer. Log in to your bank and pay this email address:</p>
                <p className="mt-3 text-[1.1rem] font-bold break-all">{donate.zelle}</p>
                <CopyButton value={donate.zelle} label="Copy Zelle email" className="mt-4 w-fit" />
              </div>

              <div className={`${card} card-elevate`}>
                <CardGlow />
                <span className="flex items-center gap-3">
                  <SiVenmo aria-hidden size={24} color="default" />
                  <span className="text-[1.3rem] font-bold">Venmo</span>
                </span>
                <p className="mt-2 text-muted-foreground">Send to Cary Masjid, {donate.venmoHandle}.</p>
                <a href={donate.venmo} {...ext} className="mt-auto inline-flex w-fit items-center gap-2 pt-4 font-semibold text-primary hover:underline">
                  Open Venmo <IconArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>

              <div className={`${card} card-elevate`}>
                <CardGlow />
                <span className="flex items-center gap-3">
                  <SiPaypal aria-hidden size={24} color="default" />
                  <span className="text-[1.3rem] font-bold">PayPal</span>
                </span>
                <p className="mt-2 text-muted-foreground">Make a one-time donation or a pledge.</p>
                <span className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4">
                  <a href={donate.paypalDonate} {...ext} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                    Donate or pledge <IconArrowUpRight aria-hidden className="size-4" />
                  </a>
                  <a href={donate.paypalMe} {...ext} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                    paypal.me/CaryMasjid <IconArrowUpRight aria-hidden className="size-4" />
                  </a>
                </span>
              </div>

              <div className={`${card} card-elevate`}>
                <CardGlow />
                <span className="flex items-center gap-3">
                  <IconHeartHandshake aria-hidden className="size-7 text-primary" stroke={1.5} />
                  <span className="text-[1.3rem] font-bold">ICC Youth</span>
                </span>
                <p className="mt-2 text-muted-foreground">Help the youth committee keep its programs going.</p>
                <a href={donate.youth} {...ext} className="mt-auto inline-flex w-fit items-center gap-2 pt-4 font-semibold text-primary hover:underline">
                  Give to ICC Youth <IconArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>
            <p className="mt-5 text-[0.9rem] text-muted-foreground">Payments are made on the masjid&rsquo;s own giving pages. This site never takes card details.</p>
          </div>
        </section>

        {/* Sadaqah jariyah */}
        <section aria-labelledby="jariyah-title" className={`${wrap} grid gap-8 py-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
          <h2 id="jariyah-title" className={H2}>
            A charity that keeps giving
          </h2>
          <div>
            <p className="text-[1.15rem] leading-relaxed">{donate.jariyahLead}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {donate.jariyahPoints.map((pt) => (
                <li key={pt} className="flex items-center gap-3 rounded-2xl border bg-white/80 px-4 py-3 text-[1.05rem] font-semibold backdrop-blur-sm">
                  <IconHeartHandshake aria-hidden className="size-6 shrink-0 text-primary" stroke={1.7} />
                  {pt}
                </li>
              ))}
            </ul>
            <figure className="mt-6 border-l-4 border-primary pl-5">
              <blockquote className="text-[1.05rem] leading-relaxed text-muted-foreground">
                The Messenger of Allah ﷺ said: &ldquo;{donate.hadith.english}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-[0.9rem] font-semibold">Narrated by Abu Hurairah (ra), {donate.hadith.ref}</figcaption>
            </figure>
          </div>
        </section>

        {/* Fundraising dinner */}
        <section id="fundraising" aria-labelledby="dinner-title" className="scroll-mt-24 relative isolate overflow-hidden bg-sand py-[clamp(48px,6vw,96px)]">
          <SectionBackdrop />
          <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}>
            <div>
              <h2 id="dinner-title" className={H2}>
                Fundraising dinner
              </h2>
              <p className="mt-3 max-w-[44ch] text-[1.05rem] text-muted-foreground">Buy tickets for the masjid&rsquo;s fundraising dinner. Every ticket supports the masjid.</p>
            </div>
            <DinnerTickets />
          </div>
        </section>

        {/* Patrons and time */}
        <section aria-label="More ways to help" className={`${wrap} grid gap-3 py-[clamp(48px,6vw,96px)] md:grid-cols-2`}>
          <a href={donate.patrons} {...ext} className="card-elevate group flex flex-col gap-3 rounded-[26px] bg-night p-7 text-white md:p-9">
            <CardGlow />
            <SiWhatsapp aria-hidden size={28} color="#25D366" />
            <span className="text-[1.6rem] font-extrabold tracking-[-0.03em]">Become a Cary Masjid patron</span>
            <span className="text-white/75">Join the WhatsApp group and be a Cary Masjid patron.</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-[var(--on-dark)]">
              Join the group <IconArrowUpRight aria-hidden className="size-5" />
            </span>
          </a>
          <Link href="/volunteer" className="card-elevate group flex flex-col gap-3 rounded-[26px] border bg-white p-7 md:p-9">
            <CardGlow />
            <IconHeartHandshake aria-hidden className="size-8 text-primary" stroke={1.5} />
            <span className="text-[1.6rem] font-extrabold tracking-[-0.03em]">Give your time and skills</span>
            <span className="text-muted-foreground">Volunteer for Ramadan, youth programs, IT and audio/video, maintenance, Sunday school and more.</span>
            <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-primary">
              Sign up to volunteer <IconArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </section>

        <p className={`${wrap} pb-8 text-[0.82rem] text-soft`}>
          From the masjid&rsquo;s{" "}
          <a href={donate.sources.finance} {...ext} className="font-semibold text-primary hover:underline">
            Finance
          </a>{" "}
          and{" "}
          <a href={donate.sources.fundraising} {...ext} className="font-semibold text-primary hover:underline">
            Fundraising
          </a>{" "}
          pages.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
