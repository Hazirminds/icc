"use client"

// Daily prayers and Friday Jumuʼah: two cards of the same size and style, side by side on the home page.
// Plain semantic tables, shadcn tokens and Tabler icons, like the cards on the rest of the site.

import { IconBroadcast, IconCalendarDown, IconMicrophone2 } from "@tabler/icons-react"

import { jummah, liveUrl, prayerDate, prayers, scheduleUrl, sunrise } from "@/lib/site-data"
import { format12h, nextPrayer, shortCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"

const card = "flex h-full flex-col rounded-[28px] border bg-white p-6 md:p-7"
const ext = { target: "_blank", rel: "noreferrer" } as const

export function DailyPrayers({ className }: { className?: string }) {
  const now = useNow(30_000)
  const next = now ? nextPrayer(now) : null
  const rows = [
    ...prayers.slice(0, 1).map((p) => ({ key: p.key, name: p.name, adhan: p.adhan, iqamah: p.iqamah as string | null })),
    { key: "sunrise", name: "Sunrise", adhan: sunrise, iqamah: null },
    ...prayers.slice(1).map((p) => ({ key: p.key, name: p.name, adhan: p.adhan, iqamah: p.iqamah as string | null })),
  ]
  return (
    <section id="prayer-times" aria-labelledby="daily-title" className={cn(card, "scroll-mt-6", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="daily-title" className="text-[1.5rem] font-extrabold tracking-[-0.02em]">
          Daily prayers
        </h2>
        <p className="text-[0.9rem] text-muted-foreground">{prayerDate}</p>
      </div>
      <p aria-live="polite" className="mt-4 rounded-2xl bg-mint px-4 py-3 text-[0.98rem]">
        {next ? (
          <>
            Next: <b>{next.prayer.name}</b> adhan at <b>{format12h(next.prayer.adhan)}</b>, in {shortCountdown(next.secondsLeft)}
          </>
        ) : (
          "Today's adhan and iqamah times"
        )}
      </p>
      <table className="mt-3 w-full text-left">
        <caption className="sr-only">Adhan and iqamah times for {prayerDate}</caption>
        <thead>
          <tr className="text-[0.85rem] text-muted-foreground">
            <th scope="col" className="py-2 font-semibold">Prayer</th>
            <th scope="col" className="py-2 text-right font-semibold">Adhan</th>
            <th scope="col" className="py-2 text-right font-semibold">Iqamah</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const on = next?.prayer.key === r.key
            return (
              <tr key={r.key} aria-current={on ? "time" : undefined} className={cn("border-t text-[1.05rem]", on && "bg-primary text-white", r.key === "sunrise" && "text-muted-foreground")}>
                <th scope="row" className={cn("py-3 pl-3 font-semibold", on && "rounded-l-xl")}>{r.name}</th>
                <td className="py-3 text-right tabular-nums">{format12h(r.adhan)}</td>
                <td className={cn("py-3 pr-3 text-right font-bold tabular-nums", on && "rounded-r-xl")}>{r.iqamah ? format12h(r.iqamah) : <span className="sr-only">none</span>}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <a href={scheduleUrl} {...ext} className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-primary hover:underline">
        <IconCalendarDown aria-hidden className="size-5" stroke={1.7} /> Monthly schedule (PDF)
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  )
}

function nextFriday(now: Date) {
  const d = new Date(now)
  d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7))
  return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
}

export function FridayKhutbah({ className }: { className?: string }) {
  const now = useNow(3_600_000)
  return (
    <section aria-labelledby="jumuah-title" className={cn(card, className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="jumuah-title" className="text-[1.5rem] font-extrabold tracking-[-0.02em]">
          Friday Jumuʼah
        </h2>
        <p className="text-[0.9rem] text-muted-foreground">{now ? nextFriday(now) : "Every Friday"}</p>
      </div>
      <ol className="mt-4 flex flex-1 flex-col gap-3">
        {jummah.map((j) => (
          <li key={j.shift} className="rounded-2xl border bg-[#f7f8f8] p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[0.85rem] font-semibold text-primary">{j.shift}</p>
                <p className="flex items-center gap-1.5 font-semibold">
                  <IconMicrophone2 aria-hidden className="size-4 shrink-0 text-muted-foreground" stroke={1.7} />
                  <span className="truncate">{j.speaker}</span>
                </p>
              </div>
              <p className="shrink-0 text-right">
                <span className="block text-[0.8rem] text-muted-foreground">Khutbah</span>
                <span className="text-[1.5rem] leading-none font-extrabold tracking-[-0.02em] tabular-nums">{format12h(j.prayer)}</span>
              </p>
            </div>
            <p className="mt-2 text-[0.95rem]">
              <span className="font-semibold">Topic:</span> {j.topic}
            </p>
            <p className="mt-0.5 text-[0.85rem] text-muted-foreground">Lecture {format12h(j.lecture)}</p>
          </li>
        ))}
      </ol>
      <a href={liveUrl} {...ext} className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-white hover:bg-primary/90">
        <IconBroadcast aria-hidden className="size-5" stroke={1.7} /> Watch live on YouTube
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  )
}
