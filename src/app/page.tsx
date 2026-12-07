import type React from "react"
import { ArrowRight, BookOpen, CalendarDays, HeartHandshake, MapPin, Phone, Users } from "lucide-react"

import { jummah, placeholders, programs, site } from "@/lib/site-data"
import { SiteHeader } from "@/components/site/site-header"
import { PrayerWheel } from "@/components/site/prayer-wheel"
import { PrayerTable } from "@/components/site/prayer-table"
import { Section } from "@/components/site/section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SiteFooter } from "@/components/site/site-footer"
import { Faqs } from "@/components/site/faqs"
import { BlurFade } from "@/components/ui/blur-fade"
import { DotPattern } from "@/components/ui/dot-pattern"
import { BorderBeam } from "@/components/ui/border-beam"
import { Spotlight } from "@/components/ui/spotlight-new"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { cn } from "@/lib/utils"

const linkProps = (href: string) => ({ href }) as React.HTMLAttributes<HTMLElement>

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* Hero: welcome + the six-item wheel */}
        <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
            <Spotlight
              gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(160, 45%, 40%, .10) 0, hsla(160, 45%, 35%, .03) 50%, transparent 80%)"
              gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(45, 70%, 55%, .08) 0, hsla(45, 70%, 50%, .02) 80%, transparent 100%)"
              gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(160, 45%, 40%, .06) 0, transparent 100%)"
              duration={12}
            />
          </div>
          <DotPattern
            aria-hidden
            width={22}
            height={22}
            cr={1}
            className="-z-20 text-primary/15 [mask-image:radial-gradient(560px_circle_at_70%_45%,white,transparent)]"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-14">
            <BlurFade delay={0.05} duration={0.7}>
              <p lang="ar" className="font-arabic text-2xl text-accent-foreground">السلام عليكم</p>
              <h1 id="hero-title" className="mt-3 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl">
                A home for worship, learning and community.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                Welcome to the Islamic Center of Cary. Find today&rsquo;s prayer times, join a program, enroll your
                children at Iqra Academy, or support the masjid.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#prayer-times"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  Today&rsquo;s prayer times <ArrowRight aria-hidden className="size-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border bg-card px-6 font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/60"
                >
                  <MapPin aria-hidden className="size-4" /> Visit us
                </a>
              </div>
            </BlurFade>
            <BlurFade delay={0.2} duration={0.8} className="order-first flex w-full justify-center lg:order-none">
              <PrayerWheel />
            </BlurFade>
          </div>
        </section>

        {/* Prayer Times */}
        <Section
          id="prayer-times"
          eyebrow="Prayer Times"
          title="Today at the masjid"
          intro="Iqamah is when the congregation stands for prayer. Please arrive a few minutes early."
          className="bg-muted/50"
        >
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <BlurFade inView delay={0.05}>
              <PrayerTable />
            </BlurFade>
            <BlurFade inView delay={0.12}>
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="text-2xl">Jummah, in three shifts</h3>
                <p className="mt-1 text-muted-foreground">Every Friday. The lecture begins before each prayer.</p>
                <ol className="mt-5 flex flex-col gap-3">
                  {jummah.map((j) => (
                    <li key={j.shift} className="rounded-xl bg-muted/70 p-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-medium">{j.shift}</span>
                        <span className="font-heading text-2xl tabular-nums">{j.prayer}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Lecture {j.lecture} with {j.speaker}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </BlurFade>
          </div>
        </Section>

        {/* Programs */}
        <Section
          id="programs"
          eyebrow="Programs"
          title="Learn and gather together"
          intro="Regular programs for every age. All are welcome."
        >
          <ul className="grid gap-5 md:grid-cols-3">
            {programs.map((p, i) => (
              <li key={p.title} className="h-full">
                <BlurFade inView delay={0.05 * i} className="h-full">
                  <Card className="h-full">
                    <CardHeader>
                      <CalendarDays aria-hidden className="mb-2 size-5 text-primary" />
                      <CardTitle className="font-heading text-2xl font-normal">{p.title}</CardTitle>
                      <CardDescription className="text-base">{p.when}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-muted-foreground">{p.note}</CardContent>
                  </Card>
                </BlurFade>
              </li>
            ))}
          </ul>
        </Section>

        {/* Iqra Academy + Youth */}
        <div className="bg-muted/50">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:px-6 sm:py-24 md:grid-cols-2">
            <FeatureCard
              id="iqra-academy"
              icon={<BookOpen aria-hidden className="size-6" />}
              eyebrow="Iqra Academy"
              title="Weekend Islamic school"
              body={placeholders.iqra}
              cta="Enrollment information"
            />
            <FeatureCard
              id="youth"
              icon={<Users aria-hidden className="size-6" />}
              eyebrow="Youth"
              title="A place to belong"
              body={placeholders.youth}
              cta="See youth activities"
            />
          </div>
        </div>

        {/* Donate */}
        <Section id="donate" eyebrow="Donate" title="Support your masjid">
          <BlurFade inView>
            <div className="relative overflow-hidden rounded-3xl border bg-card p-8 sm:p-12">
              <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div className="max-w-xl">
                  <HeartHandshake aria-hidden className="mb-4 size-8 text-primary" />
                  <p className="text-lg text-muted-foreground">{placeholders.donate}</p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Donations are made only by you, on the masjid&rsquo;s secure giving page.
                  </p>
                </div>
                <HoverBorderGradient
                  as="a"
                  {...linkProps("#donate")}
                  duration={2}
                  containerClassName="rounded-full"
                  className="flex h-12 items-center gap-2 bg-primary px-8 font-medium text-primary-foreground"
                >
                  Give now <ArrowRight aria-hidden className="size-4" />
                </HoverBorderGradient>
              </div>
              <BorderBeam size={120} duration={14} colorFrom="var(--gold)" colorTo="var(--primary)" />
            </div>
          </BlurFade>
        </Section>

        {/* Questions (Aceternity Pro FAQ block, adapted) */}
        <Section
          id="questions"
          eyebrow="Questions"
          title="New to the masjid?"
          intro="A few answers for first-time visitors and new families."
        >
          <div className="max-w-3xl">
            <Faqs />
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" eyebrow="Contact Us" title="Visit the masjid" className="bg-muted/50">
          <div className="grid gap-5 md:grid-cols-3">
            <ContactItem icon={<MapPin aria-hidden className="size-5" />} label="Address">
              <a href={site.mapHref} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                {site.address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </ContactItem>
            <ContactItem icon={<Phone aria-hidden className="size-5" />} label="Phone">
              <a href={site.phoneHref} className="underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </ContactItem>
            <ContactItem icon={<CalendarDays aria-hidden className="size-5" />} label="Open">
              Daily, from Fajr until after Isha
              <Badge variant="outline" className="ml-2 rounded-full align-middle">To confirm</Badge>
            </ContactItem>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function FeatureCard({
  id,
  icon,
  eyebrow,
  title,
  body,
  cta,
}: {
  id: string
  icon: React.ReactNode
  eyebrow: string
  title: string
  body: string
  cta: string
}) {
  return (
    <BlurFade inView>
      <section id={id} aria-labelledby={`${id}-title`} className="h-full rounded-3xl border bg-card p-8">
        <div className="mb-6 grid size-12 place-items-center rounded-full bg-secondary text-primary">{icon}</div>
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-accent-foreground">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-muted-foreground">{body}</p>
        <a
          href={`#${id}`}
          className={cn(
            "mt-6 inline-flex h-11 items-center gap-2 rounded-full border px-5 font-medium outline-none transition-colors",
            "hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/60"
          )}
        >
          {cta} <ArrowRight aria-hidden className="size-4" />
        </a>
      </section>
    </BlurFade>
  )
}

function ContactItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <div className="mb-3 flex items-center gap-2 text-primary">
        {icon}
        <h3 className="font-sans text-sm font-medium uppercase tracking-[0.14em]">{label}</h3>
      </div>
      <p className="text-lg">{children}</p>
    </div>
  )
}
