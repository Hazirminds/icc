"use client"

// "Schedule a visit": the masjid's Google Form rebuilt in the page. shadcn Card, Popover + Calendar
// (Saturdays only), RadioGroup, Input, Textarea, Label and Sonner toast; Aceternity Glowing Effect
// on the card; Magic UI Shimmer Button. Tabler icons. Prototype: nothing is sent yet.

import { useState } from "react"
import { toast } from "sonner"
import { IconCalendarEvent, IconCheck, IconClock, IconId, IconMail, IconPhone, IconRefresh, IconSend } from "@tabler/icons-react"

import { visit } from "@/lib/outreach-data"
import { site } from "@/lib/site-data"
import { useNow } from "@/hooks/use-now"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { cn } from "@/lib/utils"

const fmt = (d?: Date) => (d ? d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "")
const field = "h-12 rounded-xl bg-white text-base"

function SaturdayPicker({ id, value, onChange, placeholder, invalid }: { id: string; value?: Date; onChange: (d?: Date) => void; placeholder: string; invalid?: boolean }) {
  const now = useNow(3_600_000)
  const [open, setOpen] = useState(false)
  const today = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : undefined
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        className={cn(field, "flex w-full items-center gap-2.5 border px-3.5 text-left", invalid ? "border-destructive" : "border-input", !value && "text-muted-foreground")}
      >
        <IconCalendarEvent aria-hidden className="size-5 text-primary" stroke={1.7} />
        {value ? fmt(value) : placeholder}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-1">
        {today && (
          <Calendar
            mode="single"
            selected={value}
            onSelect={(d) => {
              onChange(d)
              setOpen(false)
            }}
            today={today}
            defaultMonth={today}
            disabled={[{ before: today }, { dayOfWeek: [0, 1, 2, 3, 4, 5] }]}
            className="[--cell-size:--spacing(10)]"
          />
        )}
        <p className="px-2 pb-2 text-[0.8rem] text-muted-foreground">Tours run on Saturdays.</p>
      </PopoverContent>
    </Popover>
  )
}

export function VisitForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", date1: undefined as Date | undefined, date2: undefined as Date | undefined, arrival: "2 pm", arrivalOther: "", people: "", heard: "", heardOther: "", comments: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => {
    setF((x) => ({ ...x, [k]: v }))
    // Clear a field's error as soon as it is filled in.
    const key = k === "arrivalOther" || k === "arrival" ? "arrival" : k
    setErrors((e) => {
      if (!(key in e)) return e
      const next = { ...e }
      delete next[key as string]
      return next
    })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!f.name.trim()) er.name = "Enter your first and last name."
    if (!f.date1) er.date1 = "Choose a Saturday for your visit."
    if (!f.people.trim()) er.people = "List the names of everyone coming."
    if (f.arrival === "Other" && !f.arrivalOther.trim()) er.arrival = "Tell us what time you plan to arrive."
    setErrors(er)
    if (Object.keys(er).length) return
    setSent(true)
    toast.success("Visit request ready", { description: `${fmt(f.date1)} at ${f.arrival === "Other" ? f.arrivalOther : f.arrival}. Preview only: nothing was sent.` })
  }
  const err = (k: string) => (errors[k] ? <p id={`${k}-err`} className="mt-1 text-[0.82rem] font-semibold text-destructive">{errors[k]}</p> : null)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-10">
      {/* What to expect */}
      <div>
        <h2 id="visit-title" className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
          Visit the masjid
        </h2>
        <p className="mt-3 max-w-[46ch] text-[1.05rem] text-muted-foreground">
          Everyone is welcome to come and see the masjid, meet the community and ask questions. Pick a Saturday and we&rsquo;ll have a guide ready for you.
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {[
            { Icon: IconClock, text: visit.details[0] },
            { Icon: IconCalendarEvent, text: visit.details[1] },
            { Icon: IconId, text: visit.details[2] },
          ].map(({ Icon, text }) => (
            <li key={text} className="flex gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-primary">
                <Icon aria-hidden className="size-5" stroke={1.7} />
              </span>
              <span className="pt-2 text-[0.98rem]">{text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-1.5 rounded-2xl bg-sand p-4 text-[0.95rem]">
          <span className="font-semibold">{site.address}</span>
          <a href={`tel:${visit.phoneTel}`} className="inline-flex w-fit items-center gap-2 hover:underline">
            <IconPhone aria-hidden className="size-4 text-primary" /> {visit.phone}
          </a>
          <a href={`mailto:${visit.email}`} className="inline-flex w-fit items-center gap-2 hover:underline">
            <IconMail aria-hidden className="size-4 text-primary" /> {visit.email}
          </a>
        </div>
      </div>

      {/* Form */}
      <div className="relative rounded-[28px] border p-1.5">
        <GlowingEffect spread={40} glow disabled={false} proximity={70} inactiveZone={0.05} borderWidth={2} />
        <div className="relative rounded-[22px] bg-card p-5 shadow-calm sm:p-7">
          {sent ? (
            <div role="status" className="flex flex-col items-center py-10 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-mint text-primary">
                <IconCheck className="size-8" stroke={2} />
              </span>
              <p className="mt-4 text-[1.5rem] font-extrabold tracking-[-0.02em]">See you on {fmt(f.date1)}</p>
              <p className="mt-1.5 max-w-[44ch] text-muted-foreground">
                The interfaith team would confirm your visit{f.phone ? ` by call or text at ${f.phone}` : f.email ? ` by email at ${f.email}` : ""}. This is a design preview, so nothing was sent.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setF({ name: "", phone: "", email: "", date1: undefined, date2: undefined, arrival: "2 pm", arrivalOther: "", people: "", heard: "", heardOther: "", comments: "" })
                }}
                className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                <IconRefresh aria-hidden className="size-4" /> Schedule another visit
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} aria-labelledby="visit-title" className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="v-name" className="mb-1.5 font-semibold">First and last name</Label>
                <Input id="v-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={field} />
                {err("name")}
              </div>
              <div>
                <Label htmlFor="v-phone" className="mb-1.5 font-semibold">Phone <span className="font-normal text-muted-foreground">(if you prefer call or text)</span></Label>
                <Input id="v-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} className={field} />
              </div>
              <div>
                <Label htmlFor="v-email" className="mb-1.5 font-semibold">Email <span className="font-normal text-muted-foreground">(optional)</span></Label>
                <Input id="v-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className={field} />
              </div>
              <div>
                <Label htmlFor="v-date1" className="mb-1.5 font-semibold">Preferred Saturday</Label>
                <SaturdayPicker id="v-date1" value={f.date1} onChange={(d) => set("date1", d)} placeholder="Choose a date" invalid={!!errors.date1} />
                {err("date1")}
              </div>
              <div>
                <Label htmlFor="v-date2" className="mb-1.5 font-semibold">Backup Saturday <span className="font-normal text-muted-foreground">(optional)</span></Label>
                <SaturdayPicker id="v-date2" value={f.date2} onChange={(d) => set("date2", d)} placeholder="Choose a date" />
              </div>
              <fieldset className="sm:col-span-2" aria-describedby={errors.arrival ? "arrival-err" : undefined}>
                <legend className="mb-2 text-sm font-semibold">Arrival time</legend>
                <RadioGroup value={f.arrival} onValueChange={(v) => set("arrival", v as string)} className="flex flex-wrap gap-2">
                  {visit.arrival.map((a) => (
                    <label key={a} className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-4 text-[0.95rem] font-medium", f.arrival === a && "border-primary bg-accent")}>
                      <RadioGroupItem value={a} /> {a}
                    </label>
                  ))}
                </RadioGroup>
                {f.arrival === "Other" && (
                  <Input aria-label="Planned arrival time" placeholder="For example 2:30 pm" value={f.arrivalOther} onChange={(e) => set("arrivalOther", e.target.value)} className={cn(field, "mt-2 max-w-[260px]")} />
                )}
                <p className="mt-1.5 text-[0.82rem] text-muted-foreground">Tours run from 2 to 4 pm.</p>
                {err("arrival")}
              </fieldset>
              <div className="sm:col-span-2">
                <Label htmlFor="v-people" className="mb-1.5 font-semibold">Who is coming?</Label>
                <Textarea id="v-people" rows={2} placeholder="Names of everyone attending" value={f.people} onChange={(e) => set("people", e.target.value)} aria-invalid={!!errors.people} aria-describedby={errors.people ? "people-err" : undefined} className="rounded-xl bg-white text-base" />
                {err("people")}
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-sm font-semibold">
                  How did you hear about us? <span className="font-normal text-muted-foreground">(optional)</span>
                </legend>
                <RadioGroup value={f.heard} onValueChange={(v) => set("heard", v as string)} className="flex flex-wrap gap-2">
                  {visit.heardFrom.map((h) => (
                    <label key={h} className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-4 text-[0.95rem] font-medium", f.heard === h && "border-primary bg-accent")}>
                      <RadioGroupItem value={h} /> {h}
                    </label>
                  ))}
                </RadioGroup>
                {(f.heard === "Referral" || f.heard === "Other") && (
                  <Input
                    aria-label={f.heard === "Referral" ? "Who referred you?" : "Where did you hear about us?"}
                    placeholder={f.heard === "Referral" ? "Who referred you?" : "Tell us where"}
                    value={f.heardOther}
                    onChange={(e) => set("heardOther", e.target.value)}
                    className={cn(field, "mt-2 max-w-[320px]")}
                  />
                )}
              </fieldset>
              <div className="sm:col-span-2">
                <Label htmlFor="v-comments" className="mb-1.5 font-semibold">Questions or comments <span className="font-normal text-muted-foreground">(optional)</span></Label>
                <Textarea id="v-comments" rows={3} placeholder="Anything you would like to learn about during your visit" value={f.comments} onChange={(e) => set("comments", e.target.value)} className="rounded-xl bg-white text-base" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                <p className="text-[0.85rem] text-muted-foreground">Takes about two minutes.</p>
                <ShimmerButton type="submit" background="#0b6b58" shimmerColor="#9fe3cf" borderRadius="14px" className="h-12 px-6 text-base font-semibold">
                  <span className="flex items-center gap-2">
                    Request a visit <IconSend aria-hidden className="size-5" stroke={1.8} />
                  </span>
                </ShimmerButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
