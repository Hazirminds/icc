import type { Metadata } from "next"
import Link from "next/link"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { site } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How the Islamic Center of Cary website is built to be usable by everyone, and how to tell us about a problem.",
  alternates: { canonical: "/accessibility" },
}

const wrap = "mx-auto max-w-[900px] px-[clamp(16px,3.2vw,56px)]"

const FEATURES = [
  "Every page works with a keyboard, starting with a link that skips straight to the main content.",
  "The text size button in the header makes all text larger.",
  "Images have text descriptions, and icons that carry meaning have labels for screen readers.",
  "Animations and the home video stop automatically if your device asks for reduced motion, and the video can be paused.",
  "Colours meet WCAG 2.2 AA contrast, and links and buttons are large enough to tap.",
  "The receptionist can be used by typing or by voice, and can read answers aloud.",
]

export default function AccessibilityPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className={`${wrap} pt-8 pb-[clamp(48px,6vw,96px)] md:pt-12`}>
        <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
          <Link href="/" className="hover:text-foreground hover:underline">
            Home
          </Link>
          <span aria-hidden className="px-1.5">/</span>
          <span aria-current="page">Accessibility</span>
        </nav>
        <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">Accessibility</h1>
        <p className="mt-4 text-[1.1rem] leading-relaxed text-muted-foreground">
          The masjid is for everyone, and so is this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
        </p>
        <h2 className="mt-10 text-[1.5rem] font-extrabold tracking-[-0.02em]">What we&rsquo;ve done</h2>
        <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-[1.05rem] marker:text-primary">
          {FEATURES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h2 className="mt-10 text-[1.5rem] font-extrabold tracking-[-0.02em]">Tell us about a problem</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed">
          If something is hard to use, use the <b>Feedback</b> tab on the right of any page, or call the office at{" "}
          <a href={site.phoneHref} className="font-semibold text-primary hover:underline">
            {site.phone}
          </a>
          . We&rsquo;ll help you get what you need and fix the page.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
