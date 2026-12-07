"use client"

import { useCallback, useSyncExternalStore } from "react"

/**
 * Current time, ticking every `intervalMs`. Returns null during server render
 * and hydration, so the countdown never causes a hydration mismatch.
 */
export function useNow(intervalMs = 1000): Date | null {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const id = setInterval(onChange, intervalMs)
      return () => clearInterval(id)
    },
    [intervalMs]
  )
  const ms = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / intervalMs) * intervalMs,
    () => null
  )
  return ms === null ? null : new Date(ms)
}
