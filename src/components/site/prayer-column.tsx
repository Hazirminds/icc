"use client"

import { useDesign } from "./design-context"
import { JumuahCard, PrayerActions, TodayCard } from "./prayer-cards"
import { NightJumuah, NightToday, TilesJumuah, TilesToday } from "./cards-alt"

/** Today's prayers, Jumuʼah and actions, in the card design chosen for review. */
export function PrayerColumn() {
  const { cards } = useDesign()
  const Today = cards === 2 ? NightToday : cards === 3 ? TilesToday : TodayCard
  const Jumuah = cards === 2 ? NightJumuah : cards === 3 ? TilesJumuah : JumuahCard
  return (
    <>
      <Today className="flex-1 [grid-area:t]" />
      <Jumuah className="self-start [grid-area:j] min-[1280px]:self-auto" />
      <div className="[grid-area:a]">
        <PrayerActions />
      </div>
    </>
  )
}
