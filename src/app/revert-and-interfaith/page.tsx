import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { OutreachTabs } from "@/components/outreach/outreach-tabs"
import { VisitForm } from "@/components/outreach/visit-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { interfaith, revert } from "@/lib/outreach-data"
import { PageGlow } from "@/components/site/page-glow"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Revert Program and Interfaith",
  alternates: { canonical: "/revert-and-interfaith" },
  description: "Monthly gatherings for new Muslims, interfaith programs with our neighbors, and Saturday tours of the Islamic Center of Cary.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

export default function OutreachPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        {/* Open door: a light, airy photo of an interfaith visit fades in from the right, so the
            welcome reads first and the people come into view behind it. */}
        <div className="relative isolate overflow-hidden">
          <div aria-hidden className="fx absolute inset-y-0 right-0 -z-10 w-full md:w-[62%]">
            <Image src="/media/outreach/interfaith.webp" alt="" fill priority sizes="(max-width: 768px) 100vw, 62vw" className="object-cover object-center opacity-90" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_80%,transparent)_35%,color-mix(in_oklab,var(--background)_25%,transparent)_100%)] max-md:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--background)_88%,transparent),var(--background))]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,var(--background))]" />
          </div>
        <section aria-labelledby="page-title" className={`${wrap} pt-6 pb-16 md:pt-10 md:pb-24`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Visit and learn</span>
          </nav>
          <BlurFade>
            <h1 id="page-title" className="max-w-[20ch] text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
              <AnimatedTitle>{"Come as you are. Learn, ask and get to know us."}</AnimatedTitle>
            </h1>
            <p className="mt-4 max-w-[60ch] text-[1.1rem] text-muted-foreground">
              A monthly gathering for new Muslims, and an interfaith team that welcomes our neighbors in Cary and the Triangle. Visitors are welcome on Saturday afternoons.
            </p>
          </BlurFade>
        </section>
        </div>

        <section aria-label="Programs" className={`${wrap} pb-[clamp(56px,7vw,96px)]`}>
          <OutreachTabs />
        </section>

        <section id="visit" aria-labelledby="visit-title" className="scroll-mt-24 bg-muted/60 py-[clamp(56px,7vw,96px)]">
          <div className={wrap}>
            <VisitForm />
          </div>
        </section>

        <p className={`${wrap} py-8 text-[0.82rem] text-soft`}>
          Design preview: visit requests are not sent yet. Content from the masjid&rsquo;s{" "}
          <a href={revert.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            Revert
          </a>{" "}
          and{" "}
          <a href={interfaith.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            Interfaith
          </a>{" "}
          pages and its tour signup form.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
