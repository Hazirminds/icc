"use client"

// "Save" heart for programs and events: tap to keep it in your saved list on this device, and the
// heart pops (the micro-interaction the owner picked from the motion demo). Saved items live in this
// browser only (localStorage); the Events page can show just the saved ones.

import { useSyncExternalStore } from "react"
import { AnimatePresence, motion } from "motion/react"
import { IconHeart, IconHeartFilled } from "@tabler/icons-react"

import { cn } from "@/lib/utils"

const KEY = "icc-saved"
const listeners = new Set<() => void>()
let cache: string | null = null

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]"
  } catch {
    return "[]"
  }
}
function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => e.key === KEY && cb()
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener("storage", onStorage)
  }
}
function snapshot() {
  const v = read()
  if (v !== cache) cache = v
  return cache
}

/** The ids saved on this device. */
export function useSaved(): string[] {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]")
  try {
    return JSON.parse(raw) as string[]
  } catch {
    return []
  }
}

export function toggleSaved(id: string) {
  const list = new Set(JSON.parse(read()) as string[])
  if (list.has(id)) list.delete(id)
  else list.add(id)
  try {
    localStorage.setItem(KEY, JSON.stringify([...list]))
  } catch {}
  listeners.forEach((l) => l())
}

export function SaveHeart({ id, title, className, tone = "light" }: { id: string; title: string; className?: string; tone?: "light" | "dark" }) {
  const saved = useSaved().includes(id)
  return (
    <motion.button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
      title={saved ? "Saved" : "Save"}
      onClick={(e) => {
        e.stopPropagation()
        toggleSaved(id)
      }}
      whileTap={{ scale: 0.8 }}
      className={cn(
        "relative z-10 grid size-11 place-items-center rounded-full shadow-[0_6px_16px_-8px_rgba(16,24,40,.5)] backdrop-blur",
        tone === "light" ? "bg-white/95 text-primary" : "bg-black/45 text-white",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={String(saved)} initial={{ scale: 0.3, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.3 }} transition={{ type: "spring", stiffness: 500, damping: 15 }} className="grid">
          {saved ? <IconHeartFilled aria-hidden className="size-6" /> : <IconHeart aria-hidden className="size-6" stroke={1.8} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
