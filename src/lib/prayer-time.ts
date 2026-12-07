import { prayers, type Prayer } from "./site-data"

export function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

/** "13:00" -> { time: "1:00", period: "PM" } */
export function split12h(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  return { time: `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")}`, period: h >= 12 ? "PM" : "AM" }
}

export function format12h(hhmm: string) {
  const { time, period } = split12h(hhmm)
  return `${time} ${period}`
}

export type NextPrayer = {
  prayer: Prayer
  /** seconds until the next adhan */
  secondsLeft: number
  /** 0..1, how far we are from the previous adhan to the next one */
  progress: number
  /** prayers whose adhan has already passed today */
  pastKeys: Prayer["key"][]
}

/** The next prayer by adhan time, with a countdown and progress since the previous adhan. */
export function nextPrayer(now: Date): NextPrayer {
  const s = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  const times = prayers.map((p) => toMinutes(p.adhan) * 60)
  let idx = times.findIndex((t) => t > s)
  const pastKeys = prayers.filter((_, i) => times[i] <= s).map((p) => p.key)
  let target: number
  let prev: number
  if (idx === -1) {
    idx = 0
    target = times[0] + 86400
    prev = times[times.length - 1]
  } else {
    target = times[idx]
    prev = idx === 0 ? times[times.length - 1] - 86400 : times[idx - 1]
  }
  const secondsLeft = target - s
  const progress = Math.min(1, Math.max(0, (s - prev) / (target - prev)))
  return { prayer: prayers[idx], secondsLeft, progress, pastKeys }
}

/** "9h 26m" or "26m" */
export function shortCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  return h ? `${h}h ${m}m` : `${m}m`
}

/** "in 9 h 26 min" style for the hub */
export function hubCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  return h ? `in ${h} h ${m} min` : `in ${m} min`
}

/** Words for screen readers, e.g. "9 hours 26 minutes". */
export function spokenCountdown(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const parts = []
  if (h) parts.push(`${h} hour${h === 1 ? "" : "s"}`)
  parts.push(`${m} minute${m === 1 ? "" : "s"}`)
  return parts.join(" ")
}

/** Date of the coming Friday (today if it is Friday). */
export function nextFriday(now: Date) {
  const d = new Date(now)
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7))
  return d
}
