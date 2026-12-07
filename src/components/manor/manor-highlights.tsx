"use client"

// The hall at a glance: Magic UI Hero Video Dialog for the tour beside three cards with the
// Aceternity Glowing Effect border and Magic UI Number Ticker. Tabler icons.

import { IconSofa, IconToolsKitchen3, IconUsersGroup } from "@tabler/icons-react"

import { manor } from "@/lib/manor-data"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { NumberTicker } from "@/components/ui/number-ticker"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { BlurFade } from "@/components/ui/blur-fade"

const FACTS = [
  { Icon: IconUsersGroup, title: <><NumberTicker value={manor.capacity} className="text-[var(--m-ink)]" /> guests</>, text: "Seated, with round tables or long head tables." },
  { Icon: IconToolsKitchen3, title: "Commercial kitchen", text: "On site, for your caterer to prepare and serve." },
  { Icon: IconSofa, title: "A stage for the head table", text: "Ready for floral arches, drapes and the couple’s seating." },
]

export function ManorHighlights() {
  return (
    <section aria-labelledby="hl-title" className="mx-auto max-w-[1400px] px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,112px)]">
      <BlurFade inView>
        <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">The hall</p>
        <h2 id="hl-title" className="font-display mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02] font-semibold">
          Everything your celebration needs
        </h2>
      </BlurFade>

      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <BlurFade inView delay={0.05}>
          <HeroVideoDialog
            animationStyle="from-center"
            videoSrc={manor.video}
            thumbnailSrc="/media/manor/hall-5.webp"
            thumbnailAlt="Video tour of Le Crystal Manor"
            className="overflow-hidden rounded-[28px] shadow-[0_30px_70px_-40px_rgba(47,36,32,.6)] [--primary:#6f4a3b] [&_button]:block [&_button]:w-full [&_img]:aspect-[16/10] [&_img]:rounded-[28px] [&_img]:border-0 [&_img]:object-cover"
          />
          <p className="mt-3 text-[0.9rem] text-[var(--m-muted)]">Watch the tour: the hall dressed for an event.</p>
        </BlurFade>

        <ul className="flex flex-col gap-4">
          {FACTS.map(({ Icon, title, text }, i) => (
            <li key={i} className="flex-1">
              <BlurFade inView delay={0.1 + i * 0.06} className="h-full">
                <div className="relative h-full rounded-[24px] border border-[var(--m-line)] p-1">
                  <GlowingEffect spread={40} glow disabled={false} proximity={64} inactiveZone={0.05} borderWidth={2} />
                  <div className="relative flex h-full items-center gap-4 rounded-[20px] bg-[var(--m-pearl)] px-5 py-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--m-blush)] text-[var(--m-rose-deep)]">
                      <Icon aria-hidden className="size-6" stroke={1.6} />
                    </span>
                    <span>
                      <b className="block text-[1.15rem] font-semibold">{title}</b>
                      <span className="text-[0.94rem] text-[var(--m-muted)]">{text}</span>
                    </span>
                  </div>
                </div>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
