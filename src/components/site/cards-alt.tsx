"use client"

import { motion } from "motion/react"
import { CloudSun, Landmark, Moon, Sun, Sunrise, Sunset } from "lucide-react"

import { jummah, prayers, type Prayer } from "@/lib/site-data"
import { format12h, nextFriday, nextPrayer, shortCountdown, split12h, spokenCountdown } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"
import { MagicCard } from "@/components/ui/magic-card"
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar"
import { GlowingEffect } from "@/components/ui/glowing-effect"

const ICONS: Record<Prayer["key"], typeof Sun> = { fajr: Sunrise, dhuhr: Sun, asr: CloudSun, maghrib: Sunset, isha: Moon }

function T({ hhmm, className }: { hhmm: string; className?: string }) {
  const { time, period } = split12h(hhmm)
  return (
    <b className={cn("font-extrabold tracking-[-0.02em]", className)}>
      {time}
      <i className="ml-0.5 text-[0.6em] font-bold not-italic">{period}</i>
    </b>
  )
}

function useToday() {
  const now = useNow(15_000)
  return {
    now,
    next: now ? nextPrayer(now) : null,
    date: now?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    friday: now ? nextFriday(now).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) : "Friday",
  }
}

/* ------------------------------------------------------------------ */
/* Cards 2: Night. Magic UI Magic Card + Animated Circular Progress.   */
/* ------------------------------------------------------------------ */
const night = "[--background:#0C2C25] [--color-background:#0C2C25] [--color-border:rgba(255,255,255,.1)]"

export function NightToday({ className }: { className?: string }) {
  const { next, date } = useToday()
  const pct = next ? Math.round(next.progress * 100) : 0
  return (
    <MagicCard
      className={cn("rounded-3xl text-[#E8F2EE] shadow-[0_26px_50px_-26px_rgba(0,0,0,.55)]", night, className)}
      gradientFrom="#9FE3CF"
      gradientTo="#C9A227"
      gradientColor="#123A31"
      gradientSize={260}
    >
      <section aria-labelledby="today-title" className="flex h-full flex-col p-[18px]">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-2.5">
          <h3 id="today-title" className="text-[1.1rem] font-bold">
            Today&rsquo;s prayers
          </h3>
          <p className="text-[0.8rem] text-[#E8F2EE]/60">{date ? `${date}, sample times` : "Sample times"}</p>
        </div>

        <div className="mb-3 flex items-center gap-4 rounded-[18px] border border-white/10 bg-white/5 p-3.5">
          <AnimatedCircularProgressBar
            value={pct}
            gaugePrimaryColor="#9FE3CF"
            gaugeSecondaryColor="rgba(255,255,255,.1)"
            className="size-[92px] shrink-0 text-base"
          >
            <span className="flex flex-col items-center leading-tight">
              <span className="text-[1rem] font-extrabold text-white">{next ? shortCountdown(next.secondsLeft) : ""}</span>
              <span className="text-[10px] text-[#E8F2EE]/60">to adhan</span>
            </span>
          </AnimatedCircularProgressBar>
          <div>
            <small className="text-[0.78rem] font-semibold text-[#9FE3CF]">Next prayer</small>
            <p className="text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em] text-white">{next?.prayer.name ?? " "}</p>
            <p className="text-[0.85rem] text-[#E8F2EE]/75">
              {next ? `Adhan ${format12h(next.prayer.adhan)}, iqamah ${format12h(next.prayer.iqamah)}` : " "}
            </p>
            <span className="sr-only">{next ? `${spokenCountdown(next.secondsLeft)} until the adhan.` : ""}</span>
          </div>
        </div>

        <table className="w-full flex-1 border-separate border-spacing-y-0.5">
          <caption className="sr-only">Today&rsquo;s adhan and iqamah times (sample data)</caption>
          <thead>
            <tr className="text-[0.76rem] text-[#E8F2EE]/60">
              <th scope="col" className="w-11 pb-1.5">
                <span className="sr-only">Icon</span>
              </th>
              <th scope="col" className="pb-1.5 text-left font-semibold">Prayer</th>
              <th scope="col" className="pb-1.5 text-right font-semibold">Adhan</th>
              <th scope="col" className="px-2.5 pb-1.5 text-right font-semibold">Iqamah</th>
            </tr>
          </thead>
          <tbody>
            {prayers.map((p) => {
              const Icon = ICONS[p.key]
              const on = next?.prayer.key === p.key
              const past = !on && next?.pastKeys.includes(p.key)
              return (
                <tr key={p.key} aria-current={on ? "time" : undefined} className={cn(past && "opacity-45")}>
                  <td className={cn("rounded-l-[14px] py-2 pl-2", on && "bg-white/8 shadow-[inset_1px_0_0_rgba(159,227,207,.4),inset_0_1px_0_rgba(159,227,207,.4),inset_0_-1px_0_rgba(159,227,207,.4)]")}>
                    <span aria-hidden className={cn("grid size-9 place-items-center rounded-[11px]", on ? "bg-[#9FE3CF]/15 text-[#9FE3CF]" : "bg-white/7 text-[#7EE8CB]")}>
                      <Icon className="size-5" />
                    </span>
                  </td>
                  <th scope="row" className={cn("py-2 text-left font-bold", on && "bg-white/8 shadow-[inset_0_1px_0_rgba(159,227,207,.4),inset_0_-1px_0_rgba(159,227,207,.4)]")}>
                    {p.name}
                    {on && <span className="sr-only"> (next prayer)</span>}
                  </th>
                  <td className={cn("py-2 text-right text-white", on && "bg-white/8 shadow-[inset_0_1px_0_rgba(159,227,207,.4),inset_0_-1px_0_rgba(159,227,207,.4)]")}>
                    <T hhmm={p.adhan} />
                  </td>
                  <td className={cn("rounded-r-[14px] px-2.5 py-2 text-right", on && "bg-white/8 shadow-[inset_-1px_0_0_rgba(159,227,207,.4),inset_0_1px_0_rgba(159,227,207,.4),inset_0_-1px_0_rgba(159,227,207,.4)]")}>
                    <T hhmm={p.iqamah} className="font-semibold" />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </MagicCard>
  )
}

export function NightJumuah({ className }: { className?: string }) {
  const { friday } = useToday()
  return (
    <MagicCard
      className={cn("rounded-3xl text-[#E8F2EE] [--background:#123A31] [--color-background:#123A31] [--color-border:rgba(255,255,255,.1)]", className)}
      gradientFrom="#C9A227"
      gradientTo="#9FE3CF"
      gradientColor="#174a3e"
    >
      <section aria-labelledby="jumuah-title" className="p-[18px]">
        <div className="mb-3 flex items-center gap-3">
          <span aria-hidden className="grid size-11 place-items-center rounded-[13px] bg-[#9FE3CF]/15 text-[#9FE3CF]">
            <Landmark className="size-6" />
          </span>
          <div>
            <h3 id="jumuah-title" className="text-[1.1rem] font-bold text-white">
              Friday Jumuʼah
            </h3>
            <p className="text-[0.8rem] text-[#C9D9D3]">{friday}: three shifts, each a lecture then the khutbah</p>
          </div>
        </div>
        <ol className="grid grid-cols-1 gap-2 min-[421px]:grid-cols-3">
          {jummah.map((j) => (
            <li key={j.shift} className="flex items-baseline gap-2.5 rounded-[14px] border border-white/10 bg-white/6 px-3 py-2.5 min-[421px]:flex-col min-[421px]:gap-px">
              <span className="text-[0.78rem] font-semibold text-[#9FE3CF]">{j.shift}</span>
              <T hhmm={j.prayer} className="order-2 ml-auto text-[1.18rem] text-white min-[421px]:order-none min-[421px]:ml-0" />
              <span className="text-[0.76rem] text-[#C9D9D3]">Lecture {split12h(j.lecture).time}</span>
            </li>
          ))}
        </ol>
      </section>
    </MagicCard>
  )
}

/* ------------------------------------------------------------------ */
/* Cards 3: Tiles. Aceternity Glowing Effect on prayer tiles.          */
/* ------------------------------------------------------------------ */
function Glow({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative rounded-[18px] border border-line p-[3px]", className)}>
      <GlowingEffect spread={36} glow disabled={false} proximity={56} inactiveZone={0.05} borderWidth={2} />
      {children}
    </div>
  )
}

export function TilesToday({ className }: { className?: string }) {
  const { next, date } = useToday()
  return (
    <section aria-labelledby="today-title" className={cn("flex flex-col rounded-3xl border bg-card p-[18px] shadow-calm", className)}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-2.5">
        <h3 id="today-title" className="text-[1.1rem] font-bold">
          Today&rsquo;s prayers
        </h3>
        <p className="text-[0.8rem] text-soft">{date ? `${date}, sample times` : "Sample times"}</p>
      </div>

      <div className="mb-3 rounded-[18px] border border-[#CFE6DE] bg-[#F1F8F5] p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <small className="text-[0.78rem] font-semibold text-muted-foreground">Next prayer</small>
            <p className="text-[1.55rem] leading-tight font-extrabold tracking-[-0.03em]">{next?.prayer.name ?? " "}</p>
            <p className="text-[0.82rem] text-muted-foreground">{next ? `Iqamah ${format12h(next.prayer.iqamah)}` : " "}</p>
          </div>
          <div className="text-right">
            <small className="text-[0.78rem] font-semibold text-muted-foreground">Adhan in</small>
            <p className="text-[1.4rem] font-extrabold tracking-[-0.03em] text-primary">{next ? shortCountdown(next.secondsLeft) : " "}</p>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Time until the next adhan"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={next ? Math.round(next.progress * 100) : 0}
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#DCEFE8]"
        >
          <motion.i className="block h-full rounded-full bg-primary" animate={{ width: `${(next?.progress ?? 0) * 100}%` }} />
        </div>
      </div>

      <p aria-hidden className="mb-1.5 text-[0.76rem] font-semibold text-soft">Adhan, with iqamah below</p>
      <ul aria-label="Today's adhan and iqamah times (sample data)" className="grid flex-1 grid-cols-3 gap-1.5 min-[461px]:grid-cols-5">
        {prayers.map((p) => {
          const Icon = ICONS[p.key]
          const on = next?.prayer.key === p.key
          const past = !on && next?.pastKeys.includes(p.key)
          return (
            <li key={p.key} aria-current={on ? "time" : undefined} className={cn(past && "opacity-55")}>
              <Glow className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col items-center gap-1 rounded-[15px] px-0.5 pt-3 pb-2.5 text-center",
                    on ? "bg-primary text-white" : "bg-[#F7FAF9]"
                  )}
                >
                  <span aria-hidden className={cn("grid size-9 place-items-center rounded-full", on ? "bg-white/20" : "bg-white text-primary shadow-xs")}>
                    <Icon className="size-5" />
                  </span>
                  <span className="text-[0.84rem] font-bold">
                    {p.name}
                    {on && <span className="sr-only"> (next prayer)</span>}
                  </span>
                  <span className="sr-only">Adhan</span>
                  <T hhmm={p.adhan} className="text-[0.98rem] whitespace-nowrap min-[1280px]:text-[0.9rem] min-[1600px]:text-[1rem]" />
                  <span className={cn("text-[0.74rem]", on ? "text-white/85" : "text-soft")}>
                    <span className="sr-only">Iqamah </span>
                    <span className="font-semibold whitespace-nowrap">{format12h(p.iqamah)}</span>
                  </span>
                </div>
              </Glow>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function TilesJumuah({ className }: { className?: string }) {
  const { friday } = useToday()
  return (
    <section aria-labelledby="jumuah-title" className={cn("rounded-3xl border bg-card p-[18px] shadow-calm", className)}>
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-mint text-primary">
          <Landmark className="size-6" />
        </span>
        <div>
          <h3 id="jumuah-title" className="text-[1.1rem] font-bold">
            Friday Jumuʼah
          </h3>
          <p className="text-[0.8rem] text-muted-foreground">{friday}: three shifts, each a lecture then the khutbah</p>
        </div>
      </div>
      <ol className="grid grid-cols-1 gap-2 min-[421px]:grid-cols-3">
        {jummah.map((j) => (
          <li key={j.shift}>
            <Glow>
              <div className="flex items-baseline gap-2.5 rounded-[15px] bg-[#F7FAF9] px-3 py-2.5 min-[421px]:flex-col min-[421px]:items-center min-[421px]:gap-px min-[421px]:text-center">
                <span className="text-[0.78rem] font-semibold text-primary">{j.shift}</span>
                <T hhmm={j.prayer} className="order-2 ml-auto text-[1.18rem] min-[421px]:order-none min-[421px]:ml-0" />
                <span className="text-[0.76rem] text-muted-foreground">Lecture {split12h(j.lecture).time}</span>
              </div>
            </Glow>
          </li>
        ))}
      </ol>
    </section>
  )
}
