import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { IconArrowUpRight, IconChevronRight, IconHeadset, IconMail, IconMapPin, IconPhone, IconRoute } from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ConnectButton } from "@/components/site/connect-button"
import { SocialLinks } from "@/components/site/social-links"
import { AppSection } from "@/components/site/app-section"
import { ContactForm } from "@/components/contact/contact-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { office, people, sources } from "@/lib/contact-data"
import { CardGlow } from "@/components/site/card-glow"
import { SectionBackdrop } from "@/components/site/section-backdrop"
import { PageGlow } from "@/components/site/page-glow"
import { AnimatedTitle } from "@/components/site/animated-title"

export const metadata: Metadata = {
  title: "Contact us",
  alternates: { canonical: "/contact" },
  description: "Call, email or visit the Islamic Center of Cary at 1155 W Chatham St, Cary, NC. Reach the Imam, finance and operations, or send a message.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]"
const ops = people.find((p) => p.id === "operations")!

export default function ContactPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        {/* Intro */}
        {/* Reaching out: Aceternity Background Beams, fine green lines with light travelling along them. */}
        <div className="relative isolate overflow-hidden">
          {/* "Stop by": a light, faded photo of the masjid's front entrance behind the title, melting into the page */}
          <div aria-hidden className="fx pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_65%_95%_at_25%_0%,black_20%,transparent_72%)]">
            <Image src="/media/photo-m-contact.webp" alt="" fill sizes="80vw" className="object-cover object-[50%_42%] opacity-[.22] saturate-[.85]" />
          </div>
        <section aria-labelledby="page-title" className={`${wrap} grid items-center gap-10 pt-6 pb-[clamp(48px,6vw,80px)] md:pt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]`}>
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
              <Link href="/" className="hover:text-foreground hover:underline">
                Home
              </Link>
              <span aria-hidden className="px-1.5">/</span>
              <span aria-current="page">Contact us</span>
            </nav>
            <BlurFade>
              <h1 id="page-title" className="max-w-[16ch] text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
                <AnimatedTitle>{"Call, write or stop by. We’re glad to help."}</AnimatedTitle>
              </h1>
              <p className="mt-5 max-w-[54ch] text-[1.1rem] text-muted-foreground">
                Call the office, reach the right person below or send us a message. Whatever you need, we will point you the right way.
              </p>
            </BlurFade>
            <ul className="mt-8 max-w-[560px] divide-y overflow-hidden rounded-[22px] border bg-white">
              <li>
                <a href={`tel:${ops.tel}`} className="flex min-h-16 w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/60">
                  <IconPhone aria-hidden className="size-5 shrink-0 text-primary" stroke={1.8} />
                  <span className="flex-1">Call the office</span>
                  <b className="text-[1.05rem]">{ops.phone}</b>
                </a>
              </li>
              <li>
                <a href={office.directions} target="_blank" rel="noreferrer" className="flex min-h-16 w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/60">
                  <IconRoute aria-hidden className="size-5 shrink-0 text-primary" stroke={1.8} />
                  <span className="flex-1">Directions to {office.street}</span>
                  <IconArrowUpRight aria-hidden className="size-5 text-muted-foreground" />
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
              <li>
                <ConnectButton route="office" className="flex min-h-16 w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/60 [&>svg:first-child]:hidden">
                  <IconHeadset aria-hidden className="size-5 shrink-0 text-primary" stroke={1.8} />
                  <span className="flex-1">Talk to a person or ask for a call back</span>
                  <IconChevronRight aria-hidden className="size-5 text-muted-foreground" />
                </ConnectButton>
              </li>
              <li>
                <Link href="/revert-and-interfaith#visit" className="flex min-h-16 w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/60">
                  <IconMapPin aria-hidden className="size-5 shrink-0 text-primary" stroke={1.8} />
                  <span className="flex-1">New to the masjid? Schedule a tour</span>
                  <IconChevronRight aria-hidden className="size-5 text-muted-foreground" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-calm lg:aspect-[4/4.4]">
            <Image src={office.photo} alt={office.photoAlt} fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[50%_60%]" />
          </div>
        </section>
        </div>

        {/* People */}
        <section aria-labelledby="people-title" className="relative isolate overflow-hidden bg-sand py-[clamp(48px,6vw,80px)]">
          <SectionBackdrop />
          <div className={wrap}>
            <h2 id="people-title" className={H2}>
              Reach the right person
            </h2>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {people.map((p) => (
                <li key={p.id} className="card-elevate flex flex-col rounded-[24px] bg-white p-5">
                  <CardGlow />
                  <p className="text-[0.9rem] font-semibold text-primary">{p.role}</p>
                  <p className="mt-1 text-[1.3rem] font-extrabold tracking-[-0.02em]">{p.name}</p>
                  <p className="mt-1 text-[0.92rem] text-muted-foreground">{p.helps}</p>
                  <div className="mt-auto flex flex-col gap-1.5 pt-5 text-[0.95rem]">
                    <a href={`tel:${p.tel}`} className="inline-flex w-fit items-center gap-2 font-semibold hover:text-primary hover:underline">
                      <IconPhone aria-hidden className="size-4 text-primary" /> {p.phone}
                    </a>
                    <a href={`mailto:${p.email}`} className="inline-flex w-fit items-center gap-2 break-all hover:text-primary hover:underline">
                      <IconMail aria-hidden className="size-4 shrink-0 text-primary" /> {p.email}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Form + map */}
        <section aria-label="Message and map" className={`${wrap} grid gap-6 py-[clamp(48px,6vw,80px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8`}>
          <ContactForm />
          <div className="flex flex-col gap-2.5">
            <div className="overflow-hidden rounded-[28px] border bg-white">
              <iframe
                title="Map showing the Islamic Center of Cary"
                src={office.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border-0 lg:aspect-auto lg:h-[340px]"
              />
              <address className="flex flex-wrap items-center justify-between gap-3 p-5 not-italic">
                <span>
                  <b className="block text-[1.1rem]">{office.name}</b>
                  <span className="text-muted-foreground">
                    {office.street}, {office.city}
                  </span>
                </span>
                <a href={office.directions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-mint px-4 py-2.5 font-semibold text-primary hover:bg-accent">
                  Directions <IconArrowUpRight aria-hidden className="size-4" />
                </a>
              </address>
            </div>
            <div className="card-elevate rounded-[28px] border bg-white p-5">
              <p className="mb-3 font-bold">Follow the masjid</p>
              <SocialLinks labels />
            </div>
          </div>
        </section>

        <AppSection />

        <p className={`${wrap} py-8 text-[0.82rem] text-soft`}>
          Design preview: messages are not sent yet. Contacts from the masjid&rsquo;s{" "}
          <a href={sources.contact} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            Contact page
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
