"use client"

// Tuition finder: pick the number of children and see the yearly tuition (Magic UI Number Ticker),
// with the monthly option worked out over 9 months. Full fee table in a shadcn Table.

import { useState } from "react"

import { sunday } from "@/lib/iqra-data"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

export function FeeCalculator() {
  const [n, setN] = useState(1)
  const [from, setFrom] = useState(sunday.fees[0].tuition)
  const fee = sunday.fees.find((f) => f.students === n)!
  const pick = (k: number) => {
    setFrom(fee.tuition)
    setN(k)
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="rounded-[26px] bg-primary p-6 text-white md:p-8">
        <p id="kids-label" className="font-semibold text-white/85">
          How many children are you enrolling?
        </p>
        <div role="radiogroup" aria-labelledby="kids-label" className="mt-3 flex flex-wrap gap-2">
          {sunday.fees.map((f) => (
            <button
              key={f.students}
              type="button"
              role="radio"
              aria-checked={n === f.students}
              onClick={() => pick(f.students)}
              className={cn(
                "grid size-12 place-items-center rounded-2xl text-[1.1rem] font-bold transition-colors",
                n === f.students ? "bg-white text-primary" : "bg-white/12 text-white hover:bg-white/20"
              )}
            >
              {f.students}
            </button>
          ))}
        </div>
        <p className="mt-8 text-white/80">Yearly tuition, books included</p>
        <p className="mt-1 text-[clamp(3rem,6vw,4.6rem)] leading-none font-extrabold tracking-[-0.04em]" aria-live="polite">
          $<NumberTicker key={n} startValue={from} value={fee.tuition} className="text-white" />
        </p>
        <p className="mt-3 text-white/85">
          Or about <b>${Math.round(fee.tuition / 9)}</b> a month if you choose monthly payments (9 months, September to May).
        </p>
        <p className="mt-6 inline-block rounded-full bg-[var(--i-gold-soft)] px-4 py-1.5 text-[0.92rem] font-semibold text-[#3a2d08]">{sunday.scholarship}</p>
      </div>

      <div className="overflow-hidden rounded-[26px] border border-[var(--sand-line)] bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-[var(--i-paper)]">
              <TableHead className="h-12 px-5 font-semibold">Number of students</TableHead>
              <TableHead className="h-12 px-5 text-right font-semibold">Yearly tuition</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sunday.fees.map((f) => (
              <TableRow key={f.students} data-state={f.students === n ? "selected" : undefined} className="data-[state=selected]:bg-[var(--mint)]">
                <TableCell className="px-5 py-3.5 text-[1rem]">{f.students}</TableCell>
                <TableCell className="px-5 py-3.5 text-right text-[1rem] font-semibold">${f.tuition.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="border-t px-5 py-3 text-[0.88rem] text-muted-foreground">{sunday.feeNote}</p>
      </div>
    </div>
  )
}
