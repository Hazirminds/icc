import { prayers, type Prayer } from "./site-data"

export function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

export function format12h(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  const suffix = h >= 12 ? "pm" : "am"
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`
}

/** The next prayer whose iqamah has not yet started, and seconds until it. */
export function nextIqamah(now: Date): { prayer: Prayer; secondsLeft: number } {
  const secondsNow = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  for (const p of prayers) {
    const s = toMinutes(p.iqamah) * 60
    if (s > secondsNow) return { prayer: p, secondsLeft: s - secondsNow }
  }
  const first = prayers[0]
  return { prayer: first, secondsLeft: 86400 - secondsNow + toMinutes(first.iqamah) * 60 }
}

export function formatCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

/** Words for screen readers, e.g. "1 hour 5 minutes". */
export function spokenCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const parts = []
  if (h) parts.push(`${h} hour${h === 1 ? "" : "s"}`)
  parts.push(`${m} minute${m === 1 ? "" : "s"}`)
  return parts.join(" ")
}
