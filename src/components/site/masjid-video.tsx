"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, Pause, Play, Volume2, VolumeX } from "lucide-react"

import { site } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function MasjidVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(false)

  // Autoplay muted, unless the visitor prefers reduced motion.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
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

  const ctl =
    "inline-flex h-[54px] min-w-[54px] items-center justify-center gap-2 rounded-full border border-white/40 bg-black/35 font-bold text-white backdrop-blur-md transition-colors hover:bg-black/50"

  return (
    <figure
      className={cn(
        "relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] bg-[#0B0F0D] md:block md:min-h-[560px]",
        className
      )}
    >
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
        className="relative block aspect-video h-auto w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
      >
        <source src="/media/icc-video.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,rgba(0,0,0,.55)_0%,rgba(0,0,0,.15)_45%,transparent_70%),linear-gradient(0deg,rgba(0,0,0,.55),transparent_50%)] md:block"
      />

      <a
        href="#top"
        className="absolute top-2.5 left-2.5 z-[3] block rounded-[18px] md:top-[clamp(14px,1.8vw,28px)] md:left-[clamp(14px,1.8vw,28px)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/icc-logo.webp"
          alt={site.name}
          className="block h-[54px] w-auto rounded-xl bg-white/92 px-2.5 py-1.5 shadow-[0_14px_30px_-12px_rgba(0,0,0,.45)] backdrop-blur-md md:h-[clamp(64px,6.4vw,104px)] md:rounded-[18px] md:px-3.5 md:py-2"
        />
      </a>

      <figcaption className="relative z-[2] max-w-[820px] p-[18px_16px_20px] text-white md:absolute md:bottom-0 md:left-0 md:p-[clamp(22px,3vw,52px)]">
        <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-[0.82rem] font-bold tracking-[0.12em] uppercase backdrop-blur-md">
          Life at the masjid
        </span>
        <h2 className="mt-[0.35em] mb-[0.3em] text-[1.7rem] leading-[1.05] font-extrabold tracking-[-0.035em] [text-shadow:0_2px_24px_rgba(0,0,0,.35)] md:text-[clamp(2rem,3.6vw,3.6rem)]">
          Step inside the prayer hall of the Islamic Center of Cary.
        </h2>
        <p className="mb-[18px] text-[1.05rem] opacity-90">{site.address}</p>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={togglePlay} className={ctl} aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? <Pause aria-hidden className="size-[22px]" /> : <Play aria-hidden className="size-[22px]" />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            className={cn(ctl, "px-5", sound && "bg-white text-primary hover:bg-white")}
          >
            {sound ? <Volume2 aria-hidden className="size-[22px]" /> : <VolumeX aria-hidden className="size-[22px]" />}
            {sound ? "Sound on" : "Turn sound on"}
          </button>
          <a href="#monthly-schedule" className={cn(ctl, "px-5")}>
            <Clock aria-hidden className="size-[22px]" /> Full timetable
          </a>
        </div>
      </figcaption>
    </figure>
  )
}
