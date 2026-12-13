"use client"

// Page titles appear word by word, once, as the page opens (Magic UI Text Animate): the text effect
// the owner picked from the motion demo. Screen readers get the whole title at once. Plain mode and
// reduced motion show the title straight away.

import { useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"

import { TextAnimate } from "@/components/ui/text-animate"

export function AnimatedTitle({ children }: { children: string }) {
  const reduce = useReducedMotion()
  const [plain, setPlain] = useState(false)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the Review tab's choice once on mount
    setPlain(document.documentElement.dataset.look === "plain")
  }, [])
  if (reduce || plain) return <>{children}</>
  return (
    <TextAnimate as="span" by="word" animation="blurInUp" startOnView={false} once duration={0.7}>
      {children}
    </TextAnimate>
  )
}
