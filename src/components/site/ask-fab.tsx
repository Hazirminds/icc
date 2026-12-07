"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Sparkles } from "lucide-react"

/** "Ask ICC" button that appears once the assistant scrolls out of view, and brings it back. */
export function AskFab() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = document.getElementById("assistant")
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const open = () => {
    document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth", block: "center" })
    window.setTimeout(() => document.getElementById("ask-input")?.focus({ preventScroll: true }), 450)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={open}
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          className="fixed right-[18px] bottom-[104px] z-[75] inline-flex h-[60px] items-center gap-2.5 rounded-full bg-[#0A4F42] pr-5 pl-2 font-bold text-white shadow-[0_18px_36px_-12px_rgba(11,107,88,.6)] max-[520px]:pr-2"
          aria-label="Ask the ICC assistant"
        >
          <span
            aria-hidden
            className="grid size-[46px] place-items-center rounded-full bg-[radial-gradient(120%_120%_at_25%_15%,#2FD3A6_0%,#0E8C70_45%,#06493B_100%)] shadow-[0_0_0_2px_rgba(255,255,255,.25)]"
          >
            <Sparkles className="size-6 [&_path:nth-child(n+2)]:stroke-[#FCD34D]" />
          </span>
          <span className="max-[520px]:hidden">Ask ICC</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
