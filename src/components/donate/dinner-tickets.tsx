"use client"

// Fundraising dinner tickets: the masjid's PayPal "Add to cart" button, rebuilt as two ticket choices.
// Choosing a ticket opens PayPal's cart in a new tab, the same as on the current site.

import { useState } from "react"
import { SiPaypal } from "@icons-pack/react-simple-icons"

import { donate } from "@/lib/about-data"
import { cn } from "@/lib/utils"

export function DinnerTickets() {
  const [pick, setPick] = useState(donate.dinner.tickets[0].id)
  return (
    <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
      <input type="hidden" name="cmd" value="_s-xclick" />
      <input type="hidden" name="hosted_button_id" value={donate.dinner.buttonId} />
      <input type="hidden" name="on0" value="Select Adult or Kids Ticket from below" />
      <input type="hidden" name="currency_code" value="USD" />
      <fieldset>
        <legend className="mb-3 font-semibold">Choose a ticket</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {donate.dinner.tickets.map((t) => (
            <label key={t.id} className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-[20px] border-2 bg-white p-5 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50", pick === t.id ? "border-primary" : "border-transparent")}>
              <input type="radio" name="os0" value={t.id} checked={pick === t.id} onChange={() => setPick(t.id)} className="sr-only" />
              <span>
                <span className="block text-[1.2rem] font-bold">{t.label}</span>
                <span className="text-[0.92rem] text-muted-foreground">Ages {t.ages}</span>
              </span>
              <span className="text-[1.8rem] font-extrabold tracking-[-0.03em]">${t.price}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary/90">
        <SiPaypal aria-hidden size={18} /> Add to cart on PayPal
      </button>
      <p className="mt-2 text-[0.88rem] text-muted-foreground">Opens PayPal in a new tab. To buy adult and kids tickets, add one, then come back and add the other before you check out.</p>
    </form>
  )
}
