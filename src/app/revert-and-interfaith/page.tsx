import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { OutreachTabs } from "@/components/outreach/outreach-tabs"
import { VisitForm } from "@/components/outreach/visit-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { Toaster } from "@/components/ui/sonner"
import { interfaith, revert } from "@/lib/outreach-data"

export const metadata: Metadata = {
  title: "Revert Program and Interfaith · Islamic Center of Cary",
  description: "Monthly gatherings for new Muslims, interfaith programs with our neighbors, and Saturday tours of the Islamic Center of Cary.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

export default function OutreachPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="page-title" className={`${wrap} pt-6 pb-10 md:pt-10`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">/</span>
            <span aria-current="page">Revert Program and Interfaith</span>
          </nav>
          <BlurFade>
            <h1 id="page-title" className="max-w-[20ch] text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
              Come as you are. Learn, ask and get to know us.
            </h1>
            <p className="mt-4 max-w-[60ch] text-[1.1rem] text-muted-foreground">
              A monthly gathering for new Muslims, and an interfaith team that welcomes our neighbors in Cary and the Triangle. Visitors are welcome on Saturday afternoons.
            </p>
          </BlurFade>
        </section>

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
      <Toaster position="bottom-center" richColors theme="light" />
    </>
  )
}
