// Site footer: contact details, three short link lists, the newsletter and social links, then copyright.

import Link from "next/link"
import { IconMail, IconMapPin, IconPhone } from "@tabler/icons-react"

import { site } from "@/lib/site-data"
import { menuLabel, topics } from "@/lib/topics"
import { NewsletterSignup } from "@/components/contact/newsletter-signup"
import { SocialLinks } from "@/components/site/social-links"
import { FooterGlow } from "@/components/site/page-glow"

// "Explore" lists the same topics, in the same order, as the home page pie menu.
const COLUMNS = [
  { title: "Explore", wide: true, links: topics.map((t) => ({ label: menuLabel(t), href: t.href })) },
  {
    title: "The masjid",
    wide: false,
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Mobile app", href: "/contact#app" },
    ],
  },
]

const link = "rounded-sm text-muted-foreground transition-colors hover:text-foreground"

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-8 overflow-hidden border-t bg-white px-[clamp(16px,3.2vw,56px)] pt-[clamp(40px,5vw,64px)] text-[0.95rem]">
      <FooterGlow />
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.1fr)] lg:gap-14">
        {/* Masjid */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/icc-logo.webp" alt={site.name} className="h-20 w-auto" />
          </Link>
          <address className="mt-5 flex flex-col gap-2.5 not-italic">
            <a href={site.mapHref} target="_blank" rel="noreferrer" className={`inline-flex items-start gap-2.5 ${link}`}>
              <IconMapPin aria-hidden className="mt-0.5 size-[18px] shrink-0 text-primary" stroke={1.7} />
              {site.address}
              <span className="sr-only"> (opens map in a new tab)</span>
            </a>
            <a href={site.phoneHref} className={`inline-flex items-center gap-2.5 ${link}`}>
              <IconPhone aria-hidden className="size-[18px] text-primary" stroke={1.7} /> {site.phone}
            </a>
            <a href="mailto:nadeem@carymasjid.org" className={`inline-flex items-center gap-2.5 ${link}`}>
              <IconMail aria-hidden className="size-[18px] text-primary" stroke={1.7} /> nadeem@carymasjid.org
            </a>
          </address>
        </div>

        {/* Links */}
        <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={`Footer: ${c.title}`}>
              <p className="mb-3 font-bold">{c.title}</p>
              <ul className={c.wide ? "grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-flow-col sm:grid-cols-none sm:grid-rows-4" : "space-y-2.5"}>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Newsletter and social */}
        <div id="newsletter" className="scroll-mt-24">
          <p className="font-bold">Get masjid news by email</p>
          <NewsletterSignup id="news-footer" className="mt-3" />
          <p className="mt-6 mb-2.5 font-bold">Follow us</p>
          <SocialLinks />
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1500px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-5 pb-[104px] text-[0.86rem] text-muted-foreground sm:pb-5">
        <p>&copy; 2026 {site.name}. All rights reserved.</p>
        <p>
          Built by{" "}
          <a href="https://hazirminds.ai" target="_blank" rel="noopener" className="font-semibold text-foreground underline-offset-4 hover:underline">
            hazirminds.ai
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  )
}
