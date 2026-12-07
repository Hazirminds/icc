"use client"

import { CalendarDays, Landmark, Moon, Radio, Sun, Sunrise, Sunset, CloudSun } from "lucide-react"

import { jummah, prayers, type Prayer } from "@/lib/site-data"
import { format12h, nextFriday, nextPrayer, shortCountdown, split12h, spokenCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"

const PRAYER_ICONS: Record<Prayer["key"], typeof Sun> = {
  fajr: Sunrise,
  dhuhr: Sun,
  asr: CloudSun,
  maghrib: Sunset,
  isha: Moon,
}

function Time({ hhmm, className }: { hhmm: string; className?: string }) {
  const { time, period } = split12h(hhmm)
  return (
    <b className={cn("font-extrabold tracking-[-0.02em]", className)}>
      {time}
      <i className="ml-0.5 text-[0.6em] font-bold not-italic tracking-[0.02em]">{period}</i>
    </b>
  )
}

export function TodayCard({ className }: { className?: string }) {
  const now = useNow(15_000)
  const next = now ? nextPrayer(now) : null
  const NextIcon = next ? PRAYER_ICONS[next.prayer.key] : Sunrise
  const date = now?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })

  return (
    <section aria-labelledby="today-title" className={cn("flex flex-col rounded-3xl border bg-card p-[18px] shadow-calm", className)}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-1">
        <h3 id="today-title" className="text-[1.1rem] font-bold tracking-[-0.02em]">
          Today&rsquo;s prayers
        </h3>
        <p className="text-[0.8rem] text-soft">{date ? `${date}, sample times` : "Sample times"}</p>
      </div>

      <div className="mb-2.5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3.5 gap-y-1 rounded-[18px] bg-primary px-4 py-3.5 text-white">
        <span aria-hidden className="grid size-12 place-items-center rounded-[14px] bg-white/15">
          <NextIcon className="size-[27px]" />
        </span>
        <div>
          <small className="block text-[0.78rem] font-semibold opacity-85">Next prayer</small>
          <b className="block text-[1.55rem] leading-[1.1] tracking-[-0.035em]">{next?.prayer.name ?? " "}</b>
          <span className="text-[0.82rem] opacity-85">{next ? `Iqamah ${format12h(next.prayer.iqamah)}` : " "}</span>
        </div>
        <div className="text-right">
          <small className="block text-[0.78rem] font-semibold opacity-85">Adhan in</small>
          <strong className="block text-[1.35rem] leading-[1.15] tracking-[-0.03em]">
            {next ? shortCountdown(next.secondsLeft) : " "}
          </strong>
        </div>
        <div
          role="progressbar"
          aria-label="Time until the next adhan"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={next ? Math.round(next.progress * 100) : 0}
          aria-valuetext={next ? `${spokenCountdown(next.secondsLeft)} until ${next.prayer.name}` : undefined}
          className="col-span-3 mt-2 h-1.5 overflow-hidden rounded-full bg-white/25"
        >
          <i className="block h-full rounded-full bg-white transition-[width] duration-700" style={{ width: `${(next?.progress ?? 0) * 100}%` }} />
        </div>
      </div>

      <table className="w-full flex-1 border-separate border-spacing-y-0.5">
        <caption className="sr-only">Today&rsquo;s adhan and iqamah times (sample data)</caption>
        <thead>
          <tr className="text-[0.76rem] font-semibold text-soft">
            <th scope="col" className="w-12 px-2.5 pb-1.5 text-left font-semibold">
              <span className="sr-only">Icon</span>
            </th>
            <th scope="col" className="pb-1.5 text-left font-semibold">
              Prayer
            </th>
            <th scope="col" className="w-[84px] pb-1.5 text-right font-semibold">
              Adhan
            </th>
            <th scope="col" className="w-[84px] px-2.5 pb-1.5 text-right font-semibold">
              Iqamah
            </th>
          </tr>
        </thead>
        <tbody>
          {prayers.map((p) => {
            const Icon = PRAYER_ICONS[p.key]
            const isNext = next?.prayer.key === p.key
            const past = !isNext && next?.pastKeys.includes(p.key)
            return (
              <tr
                key={p.key}
                aria-current={isNext ? "time" : undefined}
                className={cn("transition-opacity", isNext && "bg-accent", past && "opacity-50")}
              >
                <td className="rounded-l-[14px] px-2.5 py-2">
                  <span aria-hidden className="grid size-9 place-items-center rounded-[11px] bg-mint text-primary">
                    <Icon className="size-[21px]" />
                  </span>
                </td>
                <th scope="row" className="py-2 text-left font-bold">
                  {p.name}
                  {isNext && <span className="sr-only"> (next prayer)</span>}
                </th>
                <td className="py-2 text-right text-[1.06rem]">
                  <Time hhmm={p.adhan} />
                </td>
                <td className="rounded-r-[14px] px-2.5 py-2 text-right text-[0.98rem]">
                  <Time hhmm={p.iqamah} className="font-semibold" />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

export function JumuahCard({ className }: { className?: string }) {
  const now = useNow(60_000)
  const friday = now ? nextFriday(now).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) : "Friday"
  return (
    <section aria-labelledby="jumuah-title" className={cn("rounded-3xl border border-sand-line bg-sand p-[18px] shadow-calm", className)}>
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-[13px] bg-primary text-white">
          <Landmark className="size-6" />
        </span>
        <div>
          <h3 id="jumuah-title" className="text-[1.1rem] font-bold tracking-[-0.02em]">
            Friday Jumuʼah
          </h3>
          <p className="text-[0.8rem] text-muted-foreground">{friday}: three shifts, each a lecture then the khutbah</p>
        </div>
      </div>
      <ol className="grid grid-cols-1 gap-2 min-[421px]:grid-cols-3">
        {jummah.map((j) => (
          <li
            key={j.shift}
            className="flex items-baseline gap-2.5 rounded-[14px] border border-sand-line bg-white px-3 py-2.5 min-[421px]:flex-col min-[421px]:gap-px"
          >
            <span className="text-[0.78rem] font-semibold text-primary">{j.shift}</span>
            <Time hhmm={j.prayer} className="order-2 ml-auto text-[1.18rem] leading-[1.2] tracking-[-0.03em] min-[421px]:order-none min-[421px]:ml-0" />
            <span className="text-[0.76rem] text-muted-foreground">Lecture {split12h(j.lecture).time}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function PrayerActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href="#watch-live"
        className="inline-flex min-h-[46px] flex-[1_1_150px] items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[0.94rem] font-semibold whitespace-nowrap text-white shadow-xs transition-transform hover:-translate-y-px"
      >
        <Radio aria-hidden className="size-5" /> Watch live
      </a>
      <a
        href="#monthly-schedule"
        className="inline-flex min-h-[46px] flex-[1_1_150px] items-center justify-center gap-2 rounded-xl border bg-white px-4 text-[0.94rem] font-semibold whitespace-nowrap shadow-xs transition-transform hover:-translate-y-px"
      >
        <CalendarDays aria-hidden className="size-5" /> Monthly schedule
      </a>
    </div>
  )
}
