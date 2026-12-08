"use client"
// Dec 2026: decorative effects (glow borders, shimmer, particles, beams, tickers) removed for a plainer look.

// The hall at a glance: Magic UI Hero Video Dialog for the tour beside three cards with the
// Aceternity Glowing Effect border and Magic UI Number Ticker. Tabler icons.

import { IconSofa, IconToolsKitchen3, IconUsersGroup } from "@tabler/icons-react"

import { manor } from "@/lib/manor-data"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { BlurFade } from "@/components/ui/blur-fade"

const FACTS = [
  { Icon: IconUsersGroup, title: <>{manor.capacity} guests</>, text: "Seated, with round tables or long head tables." },
  { Icon: IconToolsKitchen3, title: "Commercial kitchen", text: "On site, for your caterer to prepare and serve." },
  { Icon: IconSofa, title: "A stage for the head table", text: "Ready for floral arches, drapes and the couple’s seating." },
]

export function ManorHighlights() {
  return (
    <section aria-labelledby="hl-title" className="mx-auto max-w-[1760px] px-[clamp(18px,4vw,64px)] py-[clamp(56px,7vw,96px)]">
      <h2 id="hl-title" className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.02] font-semibold">
          Everything your celebration needs
        </h2>

      {/* The three cards stretch to exactly the height of the video beside them */}
      <div className="mt-8 grid items-stretch gap-2.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <BlurFade inView delay={0.05} className="self-start">
          <HeroVideoDialog
            animationStyle="from-center"
            videoSrc={manor.video}
            thumbnailSrc="/media/manor/hall-5.webp"
            thumbnailAlt="Video tour of Le Crystal Manor"
            className="overflow-hidden rounded-[28px] shadow-[0_30px_70px_-40px_rgba(47,36,32,.6)] [--primary:#6f4a3b] [&_button]:block [&_button]:w-full [&_img]:aspect-[16/10] [&_img]:rounded-[28px] [&_img]:border-0 [&_img]:object-cover"
          />
        </BlurFade>

        <ul className="grid gap-2.5 lg:grid-rows-3">
          {FACTS.map(({ Icon, title, text }, i) => (
            <li key={i} className="min-h-0">
              <BlurFade inView delay={0.1 + i * 0.06} className="h-full">
                <div className="relative h-full rounded-[24px] border border-[var(--m-line)] p-1">
                  <div className="relative flex h-full items-center gap-4 rounded-[20px] bg-[var(--m-pearl)] px-5 py-5 lg:py-3 xl:py-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--m-blush)] text-[var(--m-rose-deep)] lg:size-10 xl:size-12">
                      <Icon aria-hidden className="size-6" stroke={1.6} />
                    </span>
                    <span>
                      <b className="block text-[1.15rem] font-semibold lg:text-[1.02rem] xl:text-[1.15rem]">{title}</b>
                      <span className="text-[0.94rem] text-[var(--m-muted)] lg:text-[0.86rem] xl:text-[0.94rem]">{text}</span>
                    </span>
                  </div>
                </div>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-[0.9rem] text-[var(--m-muted)]">Watch the tour: the hall dressed for an event.</p>
    </section>
  )
}
