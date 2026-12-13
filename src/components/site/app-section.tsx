// The Cary Masjid app: features from the masjid's app flyer, store links and the flyer itself.
// Shown on the Contact page.

import Image from "next/image"
import { SiApple } from "@icons-pack/react-simple-icons"
import { IconCircleCheck } from "@tabler/icons-react"

import { app } from "@/lib/site-data"
import { SectionBackdrop } from "@/components/site/section-backdrop"

const ext = { target: "_blank", rel: "noreferrer" } as const

const badge =
  "inline-flex h-[60px] min-w-[200px] items-center gap-3 rounded-[14px] bg-black px-5 text-white ring-1 ring-white/25 shadow-[0_14px_30px_-16px_rgba(0,0,0,.6)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"

/** The four-colour Google Play triangle. */
function PlayMark() {
  return (
    <svg aria-hidden viewBox="0 0 28 30" className="h-[28px] w-[26px] shrink-0">
      <path d="M1.2 1.1 15.6 15 1.2 28.9c-.4-.3-.7-.9-.7-1.6V2.7c0-.7.3-1.3.7-1.6Z" fill="#00d7fe" />
      <path d="M20.4 10.2 15.6 15 1.2 1.1c.5-.4 1.3-.5 2.1 0l17.1 9.1Z" fill="#00f076" />
      <path d="M20.4 19.8 3.3 28.9c-.8.5-1.6.4-2.1 0L15.6 15l4.8 4.8Z" fill="#ff3a44" />
      <path d="M26 15c0 .8-.4 1.5-1.2 1.9l-4.4 2.9-4.8-4.8 4.8-4.8 4.4 2.9c.8.4 1.2 1.1 1.2 1.9Z" fill="#ffd000" />
    </svg>
  )
}

const APP_FEATURES = [
  "Stay updated with prayer, iqama and Jumuʼah timings",
  "Access the latest information on masjid updates and events",
  "Make secure donations with ease",
  "Learn more about the Cary Masjid community and its offerings",
]

export function AppSection() {
  return (
    <section id="app" aria-labelledby="app-title" className="scroll-mt-28 relative isolate overflow-hidden bg-sand py-[clamp(48px,6vw,96px)]">
      <SectionBackdrop />
          <div className={`mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)] grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-16`}>
            <div>
              <h2 id="app-title" className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.03] font-extrabold tracking-[-0.035em]">
                Download the {app.name} app
              </h2>
              <ul className="mt-6 flex flex-col gap-3 text-[1.08rem]">
                {APP_FEATURES.map((f) => (
                  <li key={f} className="flex gap-3">
                    <IconCircleCheck aria-hidden className="mt-0.5 size-6 shrink-0 text-primary" stroke={1.7} />
                    {f}
                  </li>
                ))}
              </ul>
              {/* Store badges drawn in the stores' own style: black, a thin light edge, the system
                  font, and the full-colour Google Play mark */}
              <div className="mt-8 flex flex-wrap gap-3" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}>
                <a href={app.ios} {...ext} className={badge}>
                  <SiApple aria-hidden size={28} />
                  <span className="text-left leading-none">
                    <span className="block text-[0.7rem] tracking-[0.01em]">Download on the</span>
                    <span className="mt-1 block text-[1.32rem] font-semibold tracking-[-0.01em]">App Store</span>
                  </span>
                </a>
                <a href={app.android} {...ext} className={badge}>
                  <PlayMark />
                  <span className="text-left leading-none">
                    <span className="block text-[0.7rem] tracking-[0.04em] uppercase">Get it on</span>
                    <span className="mt-1 block text-[1.32rem] font-semibold tracking-[-0.01em]">Google Play</span>
                  </span>
                </a>
              </div>
            </div>
            <Image
              src="/media/app-promo.webp"
              alt="The Cary Masjid app on a phone, showing prayer times, donations and news, with App Store and Google Play QR codes"
              width={900}
              height={1200}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="mx-auto w-full max-w-[460px] rounded-[28px] shadow-calm"
            />
          </div>
        </section>
  )
}
