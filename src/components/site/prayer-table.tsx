"use client"

import { prayers, site } from "@/lib/site-data"
import { format12h, nextIqamah } from "@/lib/prayer-time"
import { useNow } from "@/hooks/use-now"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function PrayerTable() {
  const now = useNow(30_000)
  const nextKey = now ? nextIqamah(now).prayer.key : null
  const today = now?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })

  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <table className="w-full text-left">
        <caption className="border-b px-5 py-4 text-left text-sm text-muted-foreground">
          {today ? `Today, ${today}. ` : ""}
          {site.sampleDataNotice}
        </caption>
        <thead>
          <tr className="text-sm text-muted-foreground">
            <th scope="col" className="px-5 py-3 font-medium">Prayer</th>
            <th scope="col" className="px-5 py-3 font-medium">Adhan</th>
            <th scope="col" className="px-5 py-3 font-medium">Iqamah</th>
          </tr>
        </thead>
        <tbody>
          {prayers.map((p) => {
            const isNext = p.key === nextKey
            return (
              <tr
                key={p.key}
                aria-current={isNext ? "time" : undefined}
                className={cn("border-t transition-colors", isNext && "bg-secondary")}
              >
                <th scope="row" className="px-5 py-4 font-medium">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-lg">{p.name}</span>
                    <span lang="ar" className="font-arabic text-lg text-accent-foreground">{p.arabic}</span>
                    {isNext && <Badge className="rounded-full">Next</Badge>}
                  </span>
                </th>
                <td className="px-5 py-4 tabular-nums">{format12h(p.adhan)}</td>
                <td className="px-5 py-4 text-lg font-medium tabular-nums">{format12h(p.iqamah)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
