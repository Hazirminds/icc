import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { IconMail, IconPhone } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { VolunteerForm } from "@/components/contact/volunteer-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { people, sources, volunteerAreas } from "@/lib/contact-data"
import { SectionBackdrop } from "@/components/site/section-backdrop"
import { PageGlow } from "@/components/site/page-glow"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Volunteer",
  alternates: { canonical: "/volunteer" },
  description: "Sign up to volunteer at the Islamic Center of Cary: Ramadan, youth, IT and audio/video, parking, maintenance, Sunday school teaching and more.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const ops = people.find((p) => p.id === "operations")!

export default function VolunteerPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        <section aria-labelledby="page-title" className={`${wrap} grid items-center gap-8 pt-6 pb-10 md:pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
              <span aria-hidden className="px-1.5">/</span>
              <span aria-current="page">Volunteer</span>
            </nav>
            <BlurFade>
              <h1 id="page-title" className="max-w-[15ch] text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
                <AnimatedTitle>{"Lend a hand at your masjid"}</AnimatedTitle>
              </h1>
              <p className="mt-5 max-w-[56ch] text-[1.1rem] text-muted-foreground">
                From Ramadan nights to Sunday school, the Islamic Center of Cary runs on its volunteers. Choose where you&rsquo;d like to help, leave your details and the team will be in touch.
              </p>
            </BlurFade>
          </div>
          {/* Many hands: three photos of the community at work, laid like prints on a table. Each
              straightens and comes forward on hover. */}
          <div className="fx-plain-only relative aspect-[16/10] overflow-hidden rounded-[28px] shadow-calm">
            <Image src="/media/photo-m-programs.webp" alt="A full hall at the masjid listening to a lecture" fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover" />
          </div>
          <div className="fx relative mx-auto aspect-[5/4] w-full max-w-[500px]">
            {[
              { src: "/media/youth/cookout-2.webp", alt: "", pos: "left-0 top-[6%] w-[58%] -rotate-6" },
              { src: "/media/youth/taco-3.webp", alt: "", pos: "right-0 top-0 w-[52%] rotate-[5deg]" },
              { src: "/media/photo-m-programs.webp", alt: "A full hall at the masjid listening to a lecture", pos: "left-[18%] bottom-0 w-[62%] -rotate-1" },
            ].map((ph, i) => (
              <div key={ph.src} className={`group absolute aspect-[4/3] ${ph.pos} rounded-[22px] bg-white p-2 shadow-[0_24px_50px_-26px_rgba(16,24,40,.45)] transition-transform duration-500 ease-out hover:z-10 hover:scale-[1.04] hover:rotate-0 motion-reduce:transition-none`}>
                <span className="relative block size-full overflow-hidden rounded-[16px]">
                  <Image src={ph.src} alt={ph.alt} fill priority={i === 2} sizes="(max-width: 1024px) 60vw, 22vw" className="object-cover" />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Volunteer signup" className={`${wrap} pb-[clamp(48px,6vw,80px)]`}>
          <VolunteerForm />
        </section>

        <section aria-labelledby="q-title" className="relative isolate overflow-hidden bg-sand py-[clamp(40px,5vw,64px)]">
          <SectionBackdrop />
          <div className={`${wrap} flex flex-col gap-5 md:flex-row md:items-center md:justify-between`}>
            <div>
              <h2 id="q-title" className="text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-extrabold tracking-[-0.03em]">
                Questions about volunteering?
              </h2>
              <p className="mt-1 text-muted-foreground">
                {ops.name}, {ops.role.toLowerCase()}, can help. Want to teach? See the{" "}
                <Link href="/iqra-academy/sunday-school" className="font-semibold text-primary hover:underline">
                  Sunday school
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={`tel:${ops.tel}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-white hover:bg-primary/90">
                <IconPhone aria-hidden className="size-5" /> {ops.phone}
              </a>
              <a href={`mailto:${ops.email}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl border bg-white px-5 font-semibold hover:border-primary">
                <IconMail aria-hidden className="size-5 text-primary" /> {ops.email}
              </a>
            </div>
          </div>
        </section>

        <p className={`${wrap} py-8 text-[0.82rem] text-soft`}>
          Design preview: signups are not sent yet. The {volunteerAreas.length} areas come from the masjid&rsquo;s{" "}
          <a href={sources.volunteer} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            volunteer form
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
