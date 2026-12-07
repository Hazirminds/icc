import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  IconArrowUpRight,
  IconBrandFacebook,
  IconBrandX,
  IconBrandYoutube,
  IconBuildingMosque,
  IconMail,
  IconMapPin,
  IconPhone,
  IconRoute,
} from "@tabler/icons-react"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ConnectButton } from "@/components/site/connect-button"
import { ContactForm } from "@/components/contact/contact-form"
import { BlurFade } from "@/components/ui/blur-fade"
import { Toaster } from "@/components/ui/sonner"
import { office, people, social, sources } from "@/lib/contact-data"

export const metadata: Metadata = {
  title: "Contact us · Islamic Center of Cary",
  description: "Call, email or visit the Islamic Center of Cary at 1155 W Chatham St, Cary, NC. Reach the Imam, finance and operations, or send a message.",
}

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"
const H2 = "text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]"
const SOCIAL_ICONS = { facebook: IconBrandFacebook, youtube: IconBrandYoutube, x: IconBrandX }
const ops = people.find((p) => p.id === "operations")!

export default function ContactPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Intro */}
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
                Call, write or stop by. We&rsquo;re glad to help.
              </h1>
              <p className="mt-5 max-w-[54ch] text-[1.1rem] text-muted-foreground">
                Call the office, reach the right person below or send us a message. Whatever you need, we will point you the right way.
              </p>
            </BlurFade>
            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              <a href={`tel:${ops.tel}`} className="group flex items-center gap-3.5 rounded-[20px] bg-primary p-4 text-white transition-transform hover:-translate-y-0.5">
                <span className="grid size-11 place-items-center rounded-2xl bg-white/15">
                  <IconPhone aria-hidden className="size-6" stroke={1.6} />
                </span>
                <span>
                  <span className="block text-[0.85rem] text-white/75">Call the office</span>
                  <span className="text-[1.15rem] font-bold">{ops.phone}</span>
                </span>
              </a>
              <a href={office.directions} target="_blank" rel="noreferrer" className="group flex items-center gap-3.5 rounded-[20px] border bg-white p-4 transition-transform hover:-translate-y-0.5">
                <span className="grid size-11 place-items-center rounded-2xl bg-mint text-primary">
                  <IconRoute aria-hidden className="size-6" stroke={1.6} />
                </span>
                <span className="flex-1">
                  <span className="block text-[0.85rem] text-muted-foreground">Get directions</span>
                  <span className="text-[1.05rem] font-bold">{office.street}, Cary</span>
                </span>
                <IconArrowUpRight aria-hidden className="size-5 text-primary" />
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
              <ConnectButton route="office" className="flex items-center gap-3.5 rounded-[20px] border bg-white p-4 text-left font-bold transition-transform hover:-translate-y-0.5 [&>svg]:hidden">
                <span className="grid size-11 place-items-center rounded-2xl bg-mint text-primary">
                  <IconBuildingMosque aria-hidden className="size-6" stroke={1.6} />
                </span>
                <span>
                  <span className="block text-[0.85rem] font-normal text-muted-foreground">Prefer a call back?</span>
                  <span className="text-[1.05rem]">Talk to a person</span>
                </span>
              </ConnectButton>
              <Link href="/revert-and-interfaith#visit" className="flex items-center gap-3.5 rounded-[20px] border bg-white p-4 transition-transform hover:-translate-y-0.5">
                <span className="grid size-11 place-items-center rounded-2xl bg-mint text-primary">
                  <IconMapPin aria-hidden className="size-6" stroke={1.6} />
                </span>
                <span>
                  <span className="block text-[0.85rem] text-muted-foreground">New to the masjid?</span>
                  <span className="text-[1.05rem] font-bold">Schedule a tour</span>
                </span>
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-calm lg:aspect-[4/4.4]">
            <Image src={office.photo} alt={office.photoAlt} fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[50%_60%]" />
          </div>
        </section>

        {/* People */}
        <section aria-labelledby="people-title" className="bg-sand py-[clamp(48px,6vw,80px)]">
          <div className={wrap}>
            <h2 id="people-title" className={H2}>
              Reach the right person
            </h2>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {people.map((p) => (
                <li key={p.id} className="flex flex-col rounded-[24px] bg-white p-5">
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
            <div className="rounded-[28px] border bg-white p-5">
              <p className="font-bold">Follow the masjid</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {social.map((s) => {
                  const Icon = SOCIAL_ICONS[s.id as keyof typeof SOCIAL_ICONS]
                  return (
                    <li key={s.id}>
                      <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 font-medium hover:border-primary hover:text-primary">
                        <Icon aria-hidden className="size-5" stroke={1.6} /> {s.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        <p className={`${wrap} pb-8 text-[0.82rem] text-soft`}>
          Design preview: messages are not sent yet. Contacts from the masjid&rsquo;s{" "}
          <a href={sources.contact} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">
            Contact page
          </a>
          .
        </p>
      </main>
      <SiteFooter />
      <Toaster position="top-center" richColors />
    </>
  )
}
