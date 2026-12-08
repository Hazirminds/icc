"use client"

// The "Noor" voice orb: a globe of loose light, ported from the earlier ICC voice-guide project
// (cary-masjid.vercel.app/petals#noor, voice/orbs.ts). Points of light turn slowly; they swirl faster
// while thinking, send out rings while listening or speaking, and pulse gently when idle.
// Drawn on a canvas, so it is light enough to sit on every page. Holds still for reduced motion.

import { useEffect, useRef } from "react"

export type OrbState = "idle" | "connecting" | "listening" | "thinking" | "speaking"

const TAU = Math.PI * 2
const R = 48 // body radius; the canvas shows -75..75
const ACCENT = "#ffe27a"
const GLOBE = Array.from({ length: 260 }, (_, i) => {
  const y = 1 - (i / 259) * 2
  const r = Math.sqrt(1 - y * y)
  const a = i * 2.39996
  return [Math.cos(a) * r, y, Math.sin(a) * r, (i * 7) % 11] as const
})
const HUES = ["#ff7f9e", "#ffad5c", "#ffe27a", "#63efb8", "#5cc8ff", "#b58cff"]
const speed = (s: OrbState) => (s === "thinking" || s === "connecting" ? 3.4 : s === "speaking" ? 1.8 : s === "listening" ? 1.2 : 0.45)

function draw(g: CanvasRenderingContext2D, t: number, spin: number, lv: number, state: OrbState) {
  g.clearRect(-75, -75, 150, 150)
  if (state === "listening" || state === "speaking") {
    for (let i = 0; i < 2; i++) {
      g.beginPath()
      g.arc(0, 0, R + 6 + i * 8 + lv * (8 + i * 8) + Math.sin(t * 4 + i) * 2, 0, TAU)
      g.strokeStyle = state === "listening" ? "#3fe0b0" : ACCENT
      g.globalAlpha = 0.85 - i * 0.45
      g.lineWidth = 2.5
      g.stroke()
      g.globalAlpha = 1
    }
  }
  if (state === "idle") {
    const p = (t % 3.2) / 3.2
    g.beginPath()
    g.arc(0, 0, R + 2 + p * 24, 0, TAU)
    g.strokeStyle = ACCENT
    g.globalAlpha = Math.max(0, 0.7 - p)
    g.lineWidth = 2
    g.stroke()
    g.globalAlpha = 1
  }
  // body
  const q = g.createRadialGradient(-R * 0.3, -R * 0.35, 2, 0, 0, R * 1.1)
  ;["#1c3248", "#0d1a27", "#05090f"].forEach((c, i) => q.addColorStop(i / 2, c))
  g.beginPath()
  g.arc(0, 0, R, 0, TAU)
  g.fillStyle = q
  g.fill()
  g.globalCompositeOperation = "lighter"
  const c = Math.cos(spin)
  const s = Math.sin(spin)
  GLOBE.forEach(([x, y, z, k], i) => {
    const X = x * c - z * s
    const Z = x * s + z * c
    const wob = 1 + lv * 0.55 * Math.sin(i * 1.7 + t * 9) + Math.sin(t * 2 + k) * 0.03
    const d = (R - 13) * wob
    g.globalAlpha = 0.35 + (Z + 1) * 0.33
    g.fillStyle = HUES[(i + k) % 6]
    g.beginPath()
    g.arc(X * d, y * d, 0.9 + (Z + 1) * 0.8 + lv * 1.2, 0, TAU)
    g.fill()
  })
  g.globalAlpha = 1
  g.globalCompositeOperation = "source-over"
  if (state === "thinking" || state === "connecting") {
    g.beginPath()
    g.arc(0, 0, R + 9, spin * 1.6, spin * 1.6 + 2)
    g.strokeStyle = ACCENT
    g.lineWidth = 4
    g.lineCap = "round"
    g.stroke()
  }
}

export function NoorOrb({ state = "idle", className }: { state?: OrbState; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef(state)
  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    const canvas = ref.current
    const g = canvas?.getContext("2d")
    if (!canvas || !g) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let spin = 0
    let last = 0
    let level = 0
    let raf = 0
    const frame = (now: number) => {
      const t = now / 1000
      const dt = Math.min(0.05, t - last || 0)
      last = t
      const st = stateRef.current
      spin += reduce ? 0 : dt * speed(st)
      // a soft, made-up loudness so the light breathes while talking or listening
      const target = st === "speaking" ? 0.35 + Math.abs(Math.sin(t * 7)) * 0.35 : st === "listening" ? 0.15 + Math.abs(Math.sin(t * 3)) * 0.15 : 0
      level += (target - level) * 0.15
      const px = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1))
      if (px) {
        if (canvas.width !== px) canvas.width = canvas.height = px
        g.setTransform(px / 150, 0, 0, px / 150, px / 2, px / 2)
        draw(g, reduce ? 0 : t, spin, reduce ? 0 : level, st)
      }
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  // redraw once when the state changes under reduced motion
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const canvas = ref.current
    const g = canvas?.getContext("2d")
    if (!canvas || !g) return
    const px = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1))
    if (!px) return
    canvas.width = canvas.height = px
    g.setTransform(px / 150, 0, 0, px / 150, px / 2, px / 2)
    draw(g, 0, 0, 0, state)
  }, [state])

  return <canvas ref={ref} aria-hidden className={className ?? "block size-full"} />
}
