// Adapted from Aceternity UI Pro block "simple-footer-with-four-grids".
// Restyled to the Calm theme, with ICC links only (no placeholder social or login links).

import { site, wheelItems } from "@/lib/site-data"

const linkClass =
  "rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60"

export function SiteFooter() {
  const half = Math.ceil(wheelItems.length / 2)
  const columns = [
    { title: "Visit", items: wheelItems.slice(0, half) },
    { title: "Get involved", items: wheelItems.slice(half) },
  ]

  return (
    <footer className="relative w-full overflow-hidden border-t bg-card px-4 pt-16 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-12 text-muted-foreground sm:flex-row">
        <div className="max-w-xs">
          <a href="#top" className={`flex items-center gap-3 ${linkClass}`}>
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-primary font-arabic text-lg text-primary-foreground">
              م
            </span>
            <span className="font-heading text-xl text-foreground">{site.name}</span>
          </a>
          <address className="mt-5 not-italic leading-relaxed">
            <a href={site.mapHref} target="_blank" rel="noreferrer" className={linkClass}>
              {site.address}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
            <br />
            <a href={site.phoneHref} className={linkClass}>
              {site.phone}
            </a>
          </address>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-16">
          {columns.map((col) => (
            <nav key={col.title} aria-label={`Footer: ${col.title}`}>
              <p className="mb-4 font-medium text-foreground">{col.title}</p>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <p
        aria-hidden
        className="mx-auto mt-16 max-w-6xl select-none bg-gradient-to-b from-muted to-border bg-clip-text text-center font-heading text-6xl leading-none text-transparent sm:text-8xl lg:text-[10rem]"
      >
        Cary Masjid
      </p>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>&copy; {site.name}. All rights reserved.</p>
        <p>Design preview. {site.sampleDataNotice}</p>
      </div>
    </footer>
  )
}
