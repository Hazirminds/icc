"use client"

// A photo that tilts up and grows to face you as it scrolls into view (scroll-linked, Motion).
// Still for reduced motion and in Plain mode.

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

export function ScrollTilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div className="fx-still origin-bottom" style={reduce ? undefined : { rotateX, scale }}>
        {children}
      </motion.div>
    </div>
  )
}
