"use client"

// Highlights bento: shadcn-style cards with the Aceternity Glowing Effect border, Magic UI Number
// Ticker, Magic UI Hero Video Dialog for the tour, Magic UI Blur Fade entrances. Tabler icons.

import Image from "next/image"
import { IconBuildingMosque, IconChefHat, IconConfetti, IconPlayerPlayFilled, IconUsersGroup } from "@tabler/icons-react"

import { manor } from "@/lib/manor-data"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { NumberTicker } from "@/components/ui/number-ticker"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

function Tile({ className, children, delay = 0 }: { className?: string; children: React.ReactNode; delay?: number }) {
  return (
    <BlurFade inView delay={delay} className={cn("h-full", className)}>
      <div className="relative h-full rounded-[28px] border border-[var(--m-line)] p-1.5">
        <GlowingEffect spread={40} glow disabled={false} proximity={70} inactiveZone={0.05} borderWidth={2} />
        <div className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-[var(--m-pearl)] p-6 shadow-[0_1px_2px_rgba(43,32,38,.05),0_18px_40px_-24px_rgba(43,32,38,.25)]">{children}</div>
      </div>
    </BlurFade>
  )
}

const iconWrap = "mb-5 grid size-12 place-items-center rounded-2xl bg-[var(--m-blush)] text-[var(--m-rose-deep)]"

export function ManorHighlights() {
  return (
    <section aria-labelledby="hl-title" className="relative mx-auto max-w-[1400px] px-[clamp(18px,4vw,64px)] py-[clamp(64px,8vw,120px)]">
      <BlurFade inView>
        <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">The hall</p>
        <h2 id="hl-title" className="font-display mt-2 max-w-[18ch] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-semibold">
          Everything your celebration needs, under one roof
        </h2>
      </BlurFade>

      <div className="mt-10 grid auto-rows-[minmax(190px,auto)] gap-4 md:grid-cols-6">
        <Tile className="md:col-span-2 md:row-span-2" delay={0.05}>
          <span className={iconWrap}>
            <IconUsersGroup aria-hidden className="size-6" stroke={1.6} />
          </span>
          <p className="text-[clamp(4rem,7vw,6.2rem)] leading-none font-extrabold tracking-[-0.05em] text-[var(--m-rose-deep)]">
            <NumberTicker value={manor.capacity} className="text-[var(--m-rose-deep)]" />
          </p>
          <p className="mt-2 text-[1.15rem] font-semibold">guests, seated</p>
          <p className="mt-2 text-[var(--m-muted)]">Set with round guest tables or long head tables, as the photos show.</p>
          <div aria-hidden className="mt-auto flex gap-1.5 pt-6">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-8 flex-1 rounded-full bg-[var(--m-blush)]" style={{ opacity: 0.35 + (i % 7) * 0.09 }} />
            ))}
          </div>
        </Tile>

        <Tile className="md:col-span-4" delay={0.1}>
          <div className="grid h-full gap-5 sm:grid-cols-[1fr_1.1fr] sm:items-center">
            <div>
              <span className={iconWrap}>
                <IconPlayerPlayFilled aria-hidden className="size-5" />
              </span>
              <p className="text-[1.25rem] font-semibold">Take the video tour</p>
              <p className="mt-1.5 text-[var(--m-muted)]">See the hall dressed for an event: linens, florals, chandeliers and the stage.</p>
            </div>
            <HeroVideoDialog
              animationStyle="from-center"
              videoSrc={manor.video}
              thumbnailSrc="/media/manor/hall-5.webp"
              thumbnailAlt="Video tour of Le Crystal Manor"
              className="overflow-hidden rounded-2xl [--primary:#b4536d] [&_img]:aspect-video [&_img]:rounded-2xl [&_img]:object-cover"
            />
          </div>
        </Tile>

        <Tile className="md:col-span-2" delay={0.15}>
          <span className={iconWrap}>
            <IconChefHat aria-hidden className="size-6" stroke={1.6} />
          </span>
          <p className="text-[1.25rem] font-semibold">Commercial kitchen</p>
          <p className="mt-1.5 text-[var(--m-muted)]">On site, for your caterer to prepare and serve.</p>
        </Tile>

        <Tile className="md:col-span-2" delay={0.2}>
          <span className={iconWrap}>
            <IconConfetti aria-hidden className="size-6" stroke={1.6} />
          </span>
          <p className="text-[1.25rem] font-semibold">A stage for the head table</p>
          <p className="mt-1.5 text-[var(--m-muted)]">Ready for floral arches, drapes and the couple&rsquo;s seating.</p>
        </Tile>

        <Tile className="md:col-span-6" delay={0.25}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className={cn(iconWrap, "mb-0")}>
              <IconBuildingMosque aria-hidden className="size-6" stroke={1.6} />
            </span>
            <div className="flex-1">
              <p className="text-[1.25rem] font-semibold">On the Islamic Center of Cary campus</p>
              <p className="text-[var(--m-muted)]">{manor.address}</p>
            </div>
            <div className="relative h-24 w-full overflow-hidden rounded-2xl sm:w-72">
              <Image src="/media/photo-m-contact.webp" alt="The Islamic Center of Cary building" fill sizes="288px" className="object-cover" />
            </div>
          </div>
        </Tile>
      </div>
    </section>
  )
}
