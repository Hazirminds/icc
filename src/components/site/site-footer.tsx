// Footer adapted from the Aceternity UI Pro block "Simple Footer With Four Grids":
// logo and address on the left, four link columns, and the large faded name underneath.

import Link from "next/link"
import { MapPin, Phone } from "lucide-react"

import { site } from "@/lib/site-data"

const COLUMNS = [
  {
    title: "Visit",
    links: [
      { label: "Prayer times", href: "/#prayer-times" },
      { label: "Jumuʼah", href: "/#prayer-times" },
      { label: "Directions", href: site.mapHref },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "All events", href: "/events" },
      { label: "Iqra School", href: "/events" },
      { label: "ICC Youth", href: "/events" },
      { label: "Sisters and Brothers", href: "/events" },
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
      { label: "Donate", href: "/#donate" },
      { label: "Volunteer", href: "#volunteer" },
      { label: "Mailing list", href: "#mailing-list" },
      { label: "Accessibility", href: "#accessibility" },
    ],
  },
]

const link = "rounded-sm transition-colors hover:text-foreground"

export function SiteFooter({ reviewSpace = false }: { reviewSpace?: boolean }) {
  return (
    <footer className="relative mt-8 w-full overflow-hidden border-t bg-white px-[clamp(16px,3.2vw,56px)] pt-16 text-[0.94rem] text-muted-foreground">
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
      <p aria-hidden className="mx-auto mt-14 max-w-[1500px] bg-gradient-to-b from-[#F2F0EA] to-[#E3E8E4] bg-clip-text text-center text-[clamp(3.5rem,13vw,12rem)] leading-none font-extrabold tracking-[-0.04em] text-transparent select-none">
        Cary Masjid
      </p>
      <div className={`mx-auto flex max-w-[1500px] flex-wrap justify-between gap-x-5 gap-y-1.5 border-t pt-4 text-[0.82rem] text-soft ${reviewSpace ? "pb-[150px] sm:pb-[100px]" : "pb-[96px] sm:pb-6"}`}>
        <p>&copy; {site.name}</p>
        <p>Design preview. Prayer times shown are sample data.</p>
      </div>
    </footer>
  )
}
