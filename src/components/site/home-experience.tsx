"use client"

// The home page: the masjid video and the photo pie menu, nothing else.
// Four intros for the team to review (switch at the bottom of the screen, or ?intro= in the address):
//   explore  A. The video plays with an Explore button from the start; it opens the pie over the video.
//   bottom   B1. The video plays, then a large pie moves in by itself and settles in the centre.
//            B1 and B2 can be closed (X or Escape) and reopened with the Explore button.
//   side     B2. Same, but the pie settles on the right side (at the bottom on phones).
//   hub      C. Suggested: the video plays full screen, then shrinks into the centre of the pie
//              while the photo slices open around it. The video keeps playing in the hub. Tapping the hub
//              goes back to the full video, with an Explore button to bring the pie back.
// Visitors who prefer reduced motion get the pie straight away, with no autoplay.

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconHeartHandshake, IconPlayerPauseFilled, IconPlayerPlayFilled, IconRefresh, IconVolume, IconVolumeOff, IconX } from "@tabler/icons-react"

import { site } from "@/lib/site-data"
import { PieMenu } from "./pie-menu"
import { ExploreButton } from "./explore-button"
import { cn } from "@/lib/utils"

const INTROS = [
  { id: "explore", label: "A", name: "Explore button" },
  { id: "bottom", label: "B1", name: "Large pie in the centre" },
  { id: "side", label: "B2", name: "Pie moves to the side" },
  { id: "hub", label: "C", name: "Video into the pie" },
] as const
type Intro = (typeof INTROS)[number]["id"]

const DELAY = 3500
// Pie sizes per layout. The hub is (PIE_R_IN - 16) * 2 / 1000 of the pie's width.
const HUB_SHARE = 0.398

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb)
  return () => window.removeEventListener("popstate", cb)
}
function useIntro(): [Intro, (i: Intro) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => (new URLSearchParams(window.location.search).get("intro") as Intro) || "explore",
    () => "explore" as Intro,
  )
  const set = useCallback((i: Intro) => {
    const url = new URL(window.location.href)
    url.searchParams.set("intro", i)
    window.history.replaceState(null, "", url)
    window.dispatchEvent(new PopStateEvent("popstate"))
  }, [])
  return [INTROS.some((x) => x.id === value) ? value : "explore", set]
}

export function HomeExperience() {
  const [intro, setIntro] = useIntro()
  const [run, setRun] = useState(0)

  // The home page always opens at the top, on the video: the browser must not bring back an old
  // scroll position (after a reload or the Back button), and focus starts at the top of the page.
  useEffect(() => {
    const h = window.history
    const before = h.scrollRestoration
    h.scrollRestoration = "manual"
    window.scrollTo({ top: 0, left: 0, behavior: "instant" })
    if (document.activeElement && document.activeElement !== document.body) (document.activeElement as HTMLElement).blur()
    return () => {
      h.scrollRestoration = before
    }
  }, [])

  return (
    <>
      <Stage key={`${intro}-${run}`} intro={intro} />
      <ReviewBar intro={intro} onPick={setIntro} onReplay={() => setRun((r) => r + 1)} />
    </>
  )
}

function Stage({ intro }: { intro: Intro }) {
  const reduce = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(false)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [closed, setClosed] = useState(false) // options B1/B2: the visitor closed the pie
  const [back, setBack] = useState(false) // option C: the visitor tapped the hub to watch the full video

  // Start the video, then reveal the menu after a few seconds (straight away for reduced motion).
  useEffect(() => {
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!prefersReduce) video.current?.play().catch(() => {})
    const t = window.setTimeout(() => setReady(true), prefersReduce || intro === "explore" ? 0 : DELAY)
    return () => window.clearTimeout(t)
  }, [intro])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      setClosed(true)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const togglePlay = () => {
    const v = video.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const toggleSound = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setSound(!v.muted)
    if (!v.muted && v.paused) v.play().catch(() => {})
  }

  const ease = [0.22, 1, 0.36, 1] as const
  const spring = reduce ? { duration: 0 } : { duration: 1.1, ease }
  const ctl = "inline-flex size-12 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55"
  const hubSize = "min(88vmin, 720px)"
  const inHub = intro === "hub" && ready && !back

  // A click anywhere outside the pie (and not on a link or button) closes it, like Escape does.
  const closeOnOutside = (e: React.MouseEvent) => {
    if ((e.target as Element).closest("#main-menu, a, button, [role=group]")) return
    if (intro === "explore" && open) setOpen(false)
    if ((intro === "bottom" || intro === "side") && ready && !closed) setClosed(true)
    if (intro === "hub" && ready && !back) setBack(true)
  }

  return (
    // A mouse convenience only: Escape and the close buttons do the same for keyboard users.
    <section aria-label="The Islamic Center of Cary" onClick={closeOnOutside} className="relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-night">
      {/* Backdrop for option C once the video moves into the hub */}
      <div aria-hidden className={cn("absolute inset-0 -z-30 bg-[url(/media/masjid-poster.jpg)] bg-cover bg-center opacity-0 blur-2xl transition-opacity duration-1000", inHub && "opacity-40")} />

      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/masjid-poster.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Video tour of the prayer hall at the Islamic Center of Cary"
        className="absolute inset-0 -z-20 size-full object-cover transition-[clip-path] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
        style={{ clipPath: inHub ? `circle(calc(${hubSize} * ${HUB_SHARE / 2}) at 50% 50%)` : "circle(150vmax at 50% 50%)" }}
      >
        <source src="/media/icc-video.mp4" type="video/mp4" />
      </video>
      <div aria-hidden className={cn("absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.45)_0%,transparent_22%,transparent_65%,rgba(0,0,0,.55)_100%)] transition-opacity duration-700", inHub && "opacity-0")} />

      {/* Top: logo, text size, donate */}
      <div className="relative z-20 flex w-full items-center justify-between gap-3 px-[clamp(16px,2.4vw,48px)] pt-4">
        <Link href="/" className="rounded-2xl bg-white/92 px-3 py-2 shadow-lg backdrop-blur-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/icc-logo.webp" alt={site.name} className="h-11 w-auto md:h-14" />
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/donate" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-4 text-[0.92rem] font-semibold text-white shadow-lg hover:bg-primary/90">
            <IconHeartHandshake aria-hidden className="size-[18px]" stroke={1.8} /> Donate
          </Link>
        </div>
      </div>

      {/* Video controls */}
      <div className="absolute top-[84px] left-[clamp(16px,2.6vw,48px)] z-20 flex gap-2 sm:top-auto sm:bottom-6 md:top-auto">
        <button type="button" onClick={togglePlay} className={ctl} aria-label={playing ? "Pause video" : "Play video"}>
          {playing ? <IconPlayerPauseFilled aria-hidden className="size-5" /> : <IconPlayerPlayFilled aria-hidden className="size-5" />}
        </button>
        <button type="button" onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"} className={cn(ctl, sound && "bg-white text-primary hover:bg-white")}>
          {sound ? <IconVolume aria-hidden className="size-5" /> : <IconVolumeOff aria-hidden className="size-5" />}
        </button>
      </div>

      {/* A. Explore button, then the pie over the video */}
      {intro === "explore" && (
        <>
          <AnimatePresence>
            {ready && !open && (
              <div key="explore-wrap" className="absolute bottom-[clamp(116px,15vh,170px)] left-1/2 max-sm:bottom-[164px] z-20 -translate-x-1/2">
                <ExploreButton onClick={() => setOpen(true)} />
              </div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {open && (
              <motion.div key="pie" className="absolute inset-0 z-30 grid place-items-center bg-black/45 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}>
                <motion.div initial={{ scale: 0.7, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} transition={spring} className="relative w-[min(88vmin,680px)]">
                  <PieMenu autoFocus />
                  <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute -top-2 -right-2 grid size-12 place-items-center rounded-full bg-white text-foreground shadow-lg hover:bg-white/90">
                    <IconX aria-hidden className="size-5" />
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* B1 / B2. The pie moves in by itself; it can be closed and reopened with Explore */}
      {(intro === "bottom" || intro === "side") && (
        <AnimatePresence>
          {ready && closed && (
            <div key="explore" className="absolute bottom-[clamp(116px,15vh,170px)] left-1/2 max-sm:bottom-[164px] z-20 -translate-x-1/2">
              <ExploreButton onClick={() => setClosed(false)} />
            </div>
          )}
          {ready && !closed && (
            <div
              key="pie"
              className={cn(
                "absolute z-20",
                intro === "bottom"
                  ? "top-1/2 left-1/2 w-[min(94vw,82vh,820px)] -translate-x-1/2 -translate-y-1/2"
                  : "bottom-[84px] left-1/2 w-[min(92vw,60vh,560px)] -translate-x-1/2 sm:top-1/2 sm:right-[clamp(16px,4vw,64px)] sm:bottom-auto sm:left-auto sm:w-[min(48vw,74vh,640px)] sm:translate-x-0 sm:-translate-y-[45%]",
              )}
            >
              <motion.div
                className="relative"
                initial={intro === "bottom" ? { y: "70%", opacity: 0, scale: 0.85 } : { x: "60%", opacity: 0, rotate: 30 }}
                animate={{ y: 0, x: 0, opacity: 1, scale: 1, rotate: 0 }}
                exit={intro === "bottom" ? { y: "40%", opacity: 0, scale: 0.9 } : { x: "40%", opacity: 0 }}
                transition={spring}
              >
                <PieMenu />
                <button type="button" onClick={() => setClosed(true)} aria-label="Close menu" className="absolute top-[4%] right-[4%] z-10 grid size-12 place-items-center rounded-full bg-white text-foreground shadow-lg ring-1 ring-black/5 hover:bg-white/90">
                  <IconX aria-hidden className="size-5" />
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      )}

      {/* C. The video settles into the hub and the slices open around it */}
      {intro === "hub" && (
        <AnimatePresence>
          {ready && back && (
            <div key="explore-back" className="absolute bottom-[clamp(116px,15vh,170px)] left-1/2 max-sm:bottom-[164px] z-20 -translate-x-1/2">
              <ExploreButton onClick={() => setBack(false)} delay={0.6} />
            </div>
          )}
          {ready && !back && (
            <div key="pie" className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2" style={{ width: hubSize }}>
              <motion.div initial={{ opacity: 0, scale: 1.25, rotate: -25 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={reduce ? { duration: 0 } : { duration: 1.2, ease, delay: 0.35 }}>
                <PieMenu
                  hub={
                    <button type="button" onClick={() => setBack(true)} aria-label="Back to the full video" className="group/hub grid size-full place-items-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[clamp(11px,1.6vw,14px)] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover/hub:opacity-100 group-focus-visible/hub:opacity-100">
                        <IconPlayerPlayFilled aria-hidden className="size-4" /> Watch the video
                      </span>
                    </button>
                  }
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      )}
    </section>
  )
}

function ReviewBar({ intro, onPick, onReplay }: { intro: Intro; onPick: (i: Intro) => void; onReplay: () => void }) {
  return (
    <div role="group" aria-label="Review the home intro" className="fixed bottom-3 left-1/2 z-[60] flex max-w-[calc(100vw-24px)] max-sm:bottom-[100px] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full bg-white/95 p-1 text-[0.85rem] shadow-[0_12px_30px_-10px_rgba(0,0,0,.45)] ring-1 ring-black/5 backdrop-blur-md [scrollbar-width:none]">
      <span className="px-2.5 font-semibold whitespace-nowrap text-muted-foreground max-sm:hidden">Home intro</span>
      {INTROS.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={intro === o.id}
          title={o.name}
          onClick={() => onPick(o.id)}
          className={cn("inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 font-semibold whitespace-nowrap", intro === o.id ? "bg-foreground text-white" : "hover:bg-muted")}
        >
          <b>{o.label}</b>
          <span className="max-lg:sr-only">{o.name}</span>
        </button>
      ))}
      <button type="button" onClick={onReplay} aria-label="Replay the intro" title="Replay" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-muted">
        <IconRefresh aria-hidden className="size-[18px]" />
      </button>
    </div>
  )
}
