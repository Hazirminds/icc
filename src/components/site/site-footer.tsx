// Footer adapted from the Aceternity UI Pro block "Simple Footer With Four Grids":
// logo and address on the left, four link columns, and the large faded name underneath.

import Link from "next/link"
import { MapPin, Phone } from "lucide-react"

import { site } from "@/lib/site-data"
import { NewsletterSignup } from "@/components/contact/newsletter-signup"
import { SocialLinks } from "@/components/site/social-links"

const COLUMNS = [
  {
    title: "Visit",
    links: [
      { label: "About us", href: "/about" },
      { label: "Prayer times", href: "/#prayer-times" },
      { label: "Directions", href: site.mapHref },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "All events", href: "/events" },
      { label: "Iqra Academy", href: "/iqra-academy" },
      { label: "ICC Youth", href: "/youth" },
      { label: "Revert Program and Interfaith", href: "/revert-and-interfaith" },
    ],
  },
  {
    title: "Le Crystal Manor",
    links: [
      { label: "The hall", href: "/lecrystalmanor" },
      { label: "Request a date", href: "/lecrystalmanor#reserve" },
      { label: "Call Br. Musharraf", href: "tel:+19196495961" },
      { label: "Call Br. Irfan", href: "tel:+19192646111" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Newsletter", href: "#newsletter" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
]

const link = "rounded-sm transition-colors hover:text-foreground"

export function SiteFooter() {
  return (
    <>
    <section id="newsletter" aria-labelledby="newsletter-title" className="mt-8 scroll-mt-24 border-t bg-white px-[clamp(16px,3.2vw,56px)] py-[clamp(40px,5vw,64px)]">
      <div className="mx-auto grid max-w-[1500px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_auto] lg:gap-12">
        <div>
          <h2 id="newsletter-title" className="text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-[-0.03em]">
            Get masjid news by email
          </h2>
          <p className="mt-1 text-muted-foreground">Important updates from the masjid, straight to your inbox.</p>
        </div>
        <NewsletterSignup id="news-footer" />
        <div>
          <p className="mb-2 text-[0.9rem] font-semibold">Follow us</p>
          <SocialLinks />
        </div>
      </div>
    </section>
    <footer className="relative w-full overflow-hidden border-t bg-muted/50 px-[clamp(16px,3.2vw,56px)] pt-16 text-[0.94rem] text-muted-foreground">
      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-10 lg:flex-row">
        <div className="max-w-xs">
          <Link href="/" className="inline-flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/icc-logo.webp" alt="" className="h-14 w-auto" />
            <span className="font-bold text-foreground">{site.name}</span>
          </Link>
          <address className="mt-5 flex flex-col gap-2 not-italic">
            <a href={site.mapHref} target="_blank" rel="noreferrer" className={`inline-flex items-start gap-2 ${link}`}>
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
              {site.address}
              <span className="sr-only"> (opens map in a new tab)</span>
            </a>
            <a href={site.phoneHref} className={`inline-flex items-center gap-2 ${link}`}>
              <Phone aria-hidden className="size-4 text-primary" /> {site.phone}
            </a>
          </address>
        </div>
        <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-4 lg:w-auto lg:gap-14">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={`Footer: ${c.title}`}>
              <p className="mb-4 font-bold text-foreground">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={link} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1500px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-4 pb-[96px] text-[0.85rem] text-muted-foreground sm:pb-6">
        <p>
          &copy; {site.name}. Prayer times shown are sample data.
        </p>
        <p>
          Built by{" "}
          <a href="https://hazirminds.ai" target="_blank" rel="noopener" className="font-semibold text-foreground underline-offset-4 hover:underline">
            hazirminds.ai
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
    </>
  )
}
