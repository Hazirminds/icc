import { MapPin, Phone } from "lucide-react"

import { footerLinks, site } from "@/lib/site-data"

const SOCIALS = [
  {
    label: "Facebook",
    href: "#facebook",
    d: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z",
  },
  {
    label: "Instagram",
    href: "#instagram",
    d: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM20 4H4v16h16V4zm-1.6 14.4H5.6V5.6h12.8v12.8z",
  },
  {
    label: "YouTube",
    href: "#youtube",
    d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z",
  },
]

export function SiteFooter({ reviewSpace = false }: { reviewSpace?: boolean }) {
  return (
    <footer className="mt-2 bg-night text-[0.92rem] text-[#D0D5DD]">
      <div className="mx-auto flex max-w-[1800px] flex-wrap items-center gap-x-8 gap-y-3.5 px-[clamp(16px,3.2vw,56px)] py-[18px]">
        <a href="#top" className="inline-flex shrink-0 rounded-xl bg-white px-2.5 py-[5px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/icc-logo.webp" alt={site.name} className="block h-14 w-auto" />
        </a>
        <address className="flex flex-wrap gap-x-[22px] gap-y-1.5 not-italic">
          <a href={site.mapHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-[7px] hover:text-white hover:underline">
            <MapPin aria-hidden className="size-[17px] text-[#6CE9C3]" />
            {site.address}
            <span className="sr-only"> (opens map in a new tab)</span>
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-[7px] hover:text-white hover:underline">
            <Phone aria-hidden className="size-[17px] text-[#6CE9C3]" />
            {site.phone}
          </a>
        </address>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-[18px] gap-y-1.5 lg:ml-auto">
          {footerLinks.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-white hover:underline">
              {l.label}
            </a>
          ))}
          <span className="flex gap-1.5">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="grid size-10 place-items-center rounded-[10px] bg-white/8 hover:bg-white/15">
                <svg aria-hidden viewBox="0 0 24 24" className="size-[19px] fill-current">
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </span>
        </nav>
      </div>
      <div className={`mx-auto flex max-w-[1800px] flex-wrap justify-between gap-x-5 gap-y-1.5 border-t border-white/10 px-[clamp(16px,3.2vw,56px)] pt-2.5 text-[0.82rem] text-[#98A2B3] ${reviewSpace ? "pb-[120px]" : "pb-6"}`}>
        <p>&copy; {site.name}</p>
        <p>Design preview. {site.sampleDataNotice}</p>
      </div>
    </footer>
  )
}
