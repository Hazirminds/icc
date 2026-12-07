"use client"

// Full-size ICC video for the top of the home page. No header here: just the logo, text size,
// Donate, and play/sound controls. Autoplays muted unless the visitor prefers reduced motion.

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { IconArrowDown, IconHeartHandshake, IconPlayerPauseFilled, IconPlayerPlayFilled, IconVolume, IconVolumeOff } from "@tabler/icons-react"

import { site } from "@/lib/site-data"
import { TextSizeButton } from "./site-header"
import { cn } from "@/lib/utils"

export function HomeVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    v.play().catch(() => {})
  }, [])

  const togglePlay = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setSound(!v.muted)
    if (!v.muted && v.paused) v.play().catch(() => {})
  }
  const ctl = "inline-flex size-12 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55"

  return (
    <section aria-label="Video of the Islamic Center of Cary" className="relative isolate h-[78svh] min-h-[460px] sm:h-[min(100svh,980px)] sm:min-h-[520px] overflow-hidden bg-night">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/masjid-poster.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Video tour of the prayer hall at the Islamic Center of Cary"
        className="absolute inset-0 -z-20 size-full object-cover"
      >
        <source src="/media/icc-video.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.45)_0%,transparent_22%,transparent_70%,rgba(0,0,0,.5)_100%)]" />

      {/* Top: logo, text size, donate */}
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-[clamp(16px,2.6vw,48px)] pt-4">
        <Link href="/" className="rounded-2xl bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/icc-logo.webp" alt={site.name} className="h-12 w-auto md:h-14" />
        </Link>
        <div className="flex items-center gap-2">
          <TextSizeButton className="border-white/40 bg-white/90" />
          <Link href="/donate" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-4 text-[0.92rem] font-semibold text-white shadow-lg hover:bg-primary/90">
            <IconHeartHandshake aria-hidden className="size-[18px]" stroke={1.8} /> Donate
          </Link>
        </div>
      </div>

      {/* Bottom: controls and a cue to the menu */}
      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1600px] items-end gap-3 px-[clamp(16px,2.6vw,48px)] pb-6">
        <div className="flex gap-2">
          <button type="button" onClick={togglePlay} className={ctl} aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? <IconPlayerPauseFilled aria-hidden className="size-5" /> : <IconPlayerPlayFilled aria-hidden className="size-5" />}
          </button>
          <button type="button" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"} className={cn(ctl, sound && "bg-white text-primary hover:bg-white")}>
            {sound ? <IconVolume aria-hidden className="size-5" /> : <IconVolumeOff aria-hidden className="size-5" />}
          </button>
        </div>
        <a href="#explore" className="absolute bottom-6 left-1/2 hidden sm:inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 font-semibold whitespace-nowrap text-foreground shadow-lg hover:bg-white/90">
          Explore the masjid <IconArrowDown aria-hidden className="size-5 motion-safe:animate-bounce" />
        </a>
      </div>
    </section>
  )
}
