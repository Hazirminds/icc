"use client"

// Adapted from Aceternity UI "Placeholders and Vanish Input":
// rotating example questions, and the typed text dissolves into particles on send.
// ICC changes: accessible label, theme colours, typed and lint-clean, honours reduced motion.

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUp, Search } from "lucide-react"

import { cn } from "@/lib/utils"

type Particle = { x: number; y: number; r: number; color: string }

export function AskInput({
  placeholders,
  onSubmit,
  label,
  inputRef: externalRef,
  inputId = "ask-input",
}: {
  placeholders: string[]
  onSubmit: (value: string) => void
  label: string
  inputRef?: React.RefObject<HTMLInputElement | null>
  inputId?: string
}) {
  const reduce = useReducedMotion()
  const [current, setCurrent] = useState(0)
  const [value, setValue] = useState("")
  const [animating, setAnimating] = useState(false)
  const [focused, setFocused] = useState(false)
  const ownRef = useRef<HTMLInputElement>(null)
  const inputRef = externalRef ?? ownRef
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])

  // Rotate the example questions while the box is idle.
  useEffect(() => {
    if (reduce || focused || value) return
    const id = setInterval(() => setCurrent((p) => (p + 1) % placeholders.length), 3500)
    return () => clearInterval(id)
  }, [placeholders.length, reduce, focused, value])

  const draw = () => {
    const input = inputRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!input || !canvas || !ctx) return
    canvas.width = 800
    canvas.height = 800
    ctx.clearRect(0, 0, 800, 800)
    const cs = getComputedStyle(input)
    ctx.font = `${parseFloat(cs.fontSize) * 2}px ${cs.fontFamily}`
    ctx.fillStyle = "#101828"
    ctx.fillText(input.value, 16, 40)
    const data = ctx.getImageData(0, 0, 800, 800).data
    const out: Particle[] = []
    for (let y = 0; y < 800; y++) {
      for (let x = 0; x < 800; x++) {
        const i = 4 * (y * 800 + x)
        if (data[i + 3] > 0) out.push({ x, y, r: 1, color: `rgba(${data[i]},${data[i + 1]},${data[i + 2]},${data[i + 3] / 255})` })
      }
    }
    particles.current = out
  }

  // The sent words dissolve on a canvas over the box, but the box itself is cleared at once,
  // so the visitor can type the next question straight away.
  const vanish = () => {
    if (reduce || animating) {
      setValue("")
      return
    }
    draw()
    setValue("")
    setAnimating(true)
    const maxX = particles.current.reduce((m, p) => Math.max(m, p.x), 0)
    const frame = (pos: number) => {
      requestAnimationFrame(() => {
        const next: Particle[] = []
        for (const p of particles.current) {
          if (p.x < pos) next.push(p)
          else if (p.r > 0) {
            p.x += Math.random() > 0.5 ? 1 : -1
            p.y += Math.random() > 0.5 ? 1 : -1
            p.r -= 0.05 * Math.random()
            next.push(p)
          }
        }
        particles.current = next
        const ctx = canvasRef.current?.getContext("2d")
        if (ctx) {
          ctx.clearRect(pos, 0, 800, 800)
          for (const p of next) {
            if (p.x > pos) {
              ctx.beginPath()
              ctx.rect(p.x, p.y, p.r, p.r)
              ctx.fillStyle = p.color
              ctx.fill()
            }
          }
        }
        if (next.length > 0) frame(pos - 8)
        else setAnimating(false)
      })
    }
    frame(maxX)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const typed = value.trim()
    if (!typed) return
    onSubmit(typed)
    vanish()
  }

  return (
    <form
      role="search"
      onSubmit={submit}
      className="relative flex h-[52px] w-full items-center overflow-hidden rounded-2xl border border-input bg-white pl-3 transition-shadow focus-within:border-primary focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_14%,transparent)]"
    >
      <Search aria-hidden className="size-5 shrink-0 text-soft" />
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[22%] left-10 origin-top-left scale-50",
          animating ? "opacity-100" : "opacity-0"
        )}
      />
      <input
        id={inputId}
        ref={inputRef}
        value={value}
        autoComplete="off"
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="relative z-10 h-full min-w-0 flex-1 bg-transparent pr-2 pl-2.5 text-base outline-none"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-10 flex items-center pr-16">
        <AnimatePresence mode="wait">
          {!value && !animating && (
            <motion.p
              key={current}
              initial={{ y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease: "linear" }}
              className="truncate text-base text-[#98A2B3]"
            >
              {placeholders[current]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <button
        type="submit"
        disabled={!value.trim()}
        aria-label="Send question"
        className="relative z-10 mr-1.5 grid size-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-2))] text-white shadow-[0_8px_18px_-8px_color-mix(in_srgb,var(--primary)_80%,transparent)] transition-all duration-200 hover:scale-105 active:scale-95 disabled:scale-90 disabled:bg-none disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none motion-reduce:transition-none"
      >
        <ArrowUp aria-hidden className="size-[18px]" strokeWidth={2.4} />
      </button>
    </form>
  )
}
