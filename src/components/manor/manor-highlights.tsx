"use client"
// Dec 2026: plainer look, then (12 Dec) the three facts became photo cards with a thin moving thread.

// The hall at a glance: Magic UI Hero Video Dialog for the tour beside three cards with the
// Aceternity Glowing Effect border and Magic UI Number Ticker. Tabler icons.

import Image from "next/image"
import { IconSofa, IconToolsKitchen3, IconUsersGroup } from "@tabler/icons-react"

import { manor } from "@/lib/manor-data"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import { NumberTicker } from "@/components/ui/number-ticker"

const FACTS = [
  {
    Icon: IconUsersGroup,
    title: <><NumberTicker value={manor.capacity} className="tracking-normal text-inherit" /> guests</>,
    text: "Seated, with round tables or long head tables.",
    photo: "/media/manor/hall-3.webp",
  },
  {
    Icon: IconToolsKitchen3,
    title: "Commercial kitchen",
    text: "On site, for your caterer to prepare and serve.",
    photo: "/media/manor/hall-1.webp",
  },
  {
    Icon: IconSofa,
    title: "A stage for the head table",
    text: "Ready for floral arches, drapes and the couple’s seating.",
    photo: "/media/manor/hall-4.webp",
  },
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
          {FACTS.map(({ Icon, title, text, photo }, i) => (
            <li key={i} className="min-h-0">
              <BlurFade inView delay={0.1 + i * 0.06} className="h-full">
                {/* A photo of the hall behind each fact, warmed by a deep rose-brown wash, with a thin
                    champagne thread (Magic UI Border Beam) slowly tracing the edge. */}
                <div className="fx-manor group relative isolate flex h-full min-h-[150px] items-end overflow-hidden rounded-[24px] bg-[#2f2420] p-5 text-white shadow-[0_24px_50px_-30px_rgba(47,36,32,.7)] lg:min-h-0 xl:p-6">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 92vw, 36vw"
                    className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                  />
                  <span aria-hidden className="fx absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(47,36,32,.92)_0%,rgba(47,36,32,.72)_45%,rgba(111,74,59,.25)_100%)]" />
                  <span aria-hidden className="fx pointer-events-none absolute inset-[6px] rounded-[19px] border border-white/15" />
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-[#f3d9c9] ring-1 ring-white/25 backdrop-blur-sm lg:size-10 xl:size-12">
                      <Icon aria-hidden className="size-6" stroke={1.6} />
                    </span>
                    <span>
                      <b className="font-display block text-[1.45rem] leading-tight font-semibold lg:text-[1.25rem] xl:text-[1.5rem]">{title}</b>
                      <span className="mt-0.5 block text-[0.94rem] text-white/85 lg:text-[0.86rem] xl:text-[0.94rem]">{text}</span>
                    </span>
                  </div>
                  <BorderBeam size={120} duration={9} delay={i * 3} borderWidth={1.5} colorFrom="#f3d9c9" colorTo="#c9a227" className="fx motion-reduce:hidden" />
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
