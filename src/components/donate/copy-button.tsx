"use client"

import { useState } from "react"
import { IconCheck, IconCopy } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

/** Copies a value (such as the Zelle email) and confirms in place. */
export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setDone(true)
          setTimeout(() => setDone(false), 2000)
        } catch {}
      }}
      className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-4 font-semibold transition-colors hover:border-primary", className)}
    >
      {done ? <IconCheck aria-hidden className="size-4 text-primary" /> : <IconCopy aria-hidden className="size-4" />}
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  )
}
