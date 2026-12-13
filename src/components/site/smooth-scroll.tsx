"use client"

// Smooth page glide for the whole site (Lenis): mouse-wheel scrolling eases to a stop instead of
// jumping in steps. Off for visitors who prefer reduced motion and in the Review tab's Plain mode.
// Boxes that scroll on their own (chat, dialogs, menus, galleries) keep their normal scrolling.
// The instance is shared on window.iccLenis so the scrolling demo can switch it off and on.

import { useEffect } from "react"
import Lenis from "lenis"

declare global {
  interface Window {
    iccLenis?: Lenis
  }
}

const NATIVE = "[role=dialog], [data-radix-popper-content-wrapper], [data-slot=popover-content], [data-lenis-prevent], [data-navigator-ui], .overflow-y-auto, .overflow-auto"

export function SmoothScroll() {
  useEffect(() => {
    const html = document.documentElement
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let lenis: Lenis | null = null
    let raf = 0

    const stop = () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      lenis = null
      window.iccLenis = undefined
    }
    const start = () => {
      if (lenis || motionQuery.matches || html.dataset.look === "plain") return
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -110 }, prevent: (node) => !!node.closest?.(NATIVE) })
      window.iccLenis = lenis
      const loop = (t: number) => {
        lenis?.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    const sync = () => (motionQuery.matches || html.dataset.look === "plain" ? stop() : start())

    sync()
    motionQuery.addEventListener("change", sync)
    const watch = new MutationObserver(sync) // the Review tab switching Plain / New design
    watch.observe(html, { attributes: true, attributeFilter: ["data-look"] })
    return () => {
      motionQuery.removeEventListener("change", sync)
      watch.disconnect()
      stop()
    }
  }, [])
  return null
}
