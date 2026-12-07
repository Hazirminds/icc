"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowLeft, ArrowRight, CalendarCheck, Check, ChefHat, Minus, Phone, Plus, RotateCcw, Users } from "lucide-react"

import { eventTypes, manor, manorContacts, timeSlots } from "@/lib/manor-data"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { useNow } from "@/hooks/use-now"

type Form = {
  type: string
  guests: number
  kitchen: boolean | null
  date: Date | undefined
  flexible: boolean
  slot: string
  name: string
  phone: string
  email: string
  notes: string
}

const STEPS = ["Your event", "Date and time", "Your details", "Review"]

const empty: Form = { type: "", guests: 150, kitchen: null, date: undefined, flexible: false, slot: "", name: "", phone: "", email: "", notes: "" }

const fmtDate = (d?: Date) => (d ? d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "")

export function ReservationForm() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [f, setF] = useState<Form>(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const headRef = useRef<HTMLHeadingElement>(null)
  const now = useNow(3_600_000)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }))

  const validate = (s: number) => {
    const e: Record<string, string> = {}
    if (s === 0) {
      if (!f.type) e.type = "Choose the kind of event."
      if (!f.guests || f.guests < 1) e.guests = "Enter how many guests you expect."
    }
    if (s === 1) {
      if (!f.date) e.date = "Pick a preferred date."
      if (!f.slot) e.slot = "Choose a time of day."
    }
    if (s === 2) {
      if (!f.name.trim()) e.name = "Enter your name."
      if (!f.phone.trim() && !f.email.trim()) e.phone = "Add a phone number or email so a coordinator can reach you."
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Check the email address."
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const goTo = (s: number) => {
    setStep(s)
    setErrors({})
    requestAnimationFrame(() => headRef.current?.focus())
  }
  const next = () => validate(step) && goTo(step + 1)

  // Read the clock on the client only (no prerender value); past dates can't be chosen.
  const today = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : undefined

  if (sent) {
    return (
      <div className="rounded-3xl border bg-card p-6 text-center shadow-calm sm:p-10" role="status">
        <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-mint text-primary">
          <CalendarCheck className="size-8" />
        </span>
        <h3 className="text-[1.5rem] font-extrabold tracking-[-0.03em]">Request ready, {f.name.split(" ")[0]}</h3>
        <p className="mx-auto mt-2 max-w-[52ch] text-muted-foreground">
          {f.type} for about {f.guests} guests on {fmtDate(f.date)} ({timeSlots.find((t) => t.id === f.slot)?.label.toLowerCase()}).
        </p>
        <p className="mx-auto mt-4 max-w-[56ch] rounded-2xl bg-sand px-4 py-3 text-[0.92rem]">
          This is a design preview, so nothing was sent. To reserve today, call one of the coordinators below.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {manorContacts.map((c) => (
            <a key={c.tel} href={`tel:${c.tel}`} className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-white">
              <Phone aria-hidden className="size-4" /> {c.name} · {c.phone}
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setSent(false)
            setF(empty)
            goTo(0)
          }}
          className="mt-5 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-primary hover:underline"
        >
          <RotateCcw aria-hidden className="size-4" /> Start a new request
        </button>
      </div>
    )
  }

  const chip = (on: boolean) =>
    cn(
      "min-h-11 rounded-xl border px-3.5 text-left text-[0.92rem] font-semibold transition-colors",
      on ? "border-primary bg-accent text-primary ring-1 ring-primary" : "bg-white hover:border-[#B9C6C0]"
    )
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-[0.85rem] font-semibold text-destructive">
        {errors[k]}
      </p>
    ) : null

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          if (step < 3) next()
          else setSent(true)
        }}
        className="rounded-3xl border bg-card p-5 shadow-calm sm:p-7"
      >
        {/* Stepper */}
        <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Reservation steps">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && goTo(i)}
                aria-current={i === step ? "step" : undefined}
                className="group flex w-full flex-col gap-1.5 text-left disabled:cursor-default"
              >
                <span className={cn("h-1.5 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-line")} />
                <span className={cn("flex items-center gap-1.5 text-[0.78rem] font-semibold sm:text-[0.85rem]", i === step ? "text-foreground" : "text-soft")}>
                  <span className={cn("hidden size-5 place-items-center rounded-full text-[0.7rem] sm:grid", i < step ? "bg-primary text-white" : i === step ? "bg-foreground text-white" : "bg-muted")}>
                    {i < step ? <Check className="size-3" /> : i + 1}
                  </span>
                  {s}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <h3 ref={headRef} tabIndex={-1} className="mb-5 text-[1.3rem] font-extrabold tracking-[-0.02em] outline-none">
          {["What are you planning?", "When would you like the hall?", "How can we reach you?", "Check your request"][step]}
        </h3>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
          >
            {step === 0 && (
              <div className="flex flex-col gap-6">
                <fieldset aria-describedby={errors.type ? "type-err" : undefined}>
                  <legend className="mb-2.5 font-semibold">Type of event</legend>
                  <div role="radiogroup" className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 xl:grid-cols-3">
                    {eventTypes.map((t) => (
                      <button key={t} type="button" role="radio" aria-checked={f.type === t} onClick={() => set("type", t)} className={chip(f.type === t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                  {err("type")}
                </fieldset>

                <div>
                  <Label htmlFor="guests" className="mb-2.5 text-base font-semibold">
                    Expected guests
                  </Label>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-xl border bg-white">
                      <button type="button" aria-label="Fewer guests" onClick={() => set("guests", Math.max(1, f.guests - 10))} className="grid size-11 place-items-center rounded-l-xl hover:bg-muted">
                        <Minus className="size-4" />
                      </button>
                      <input
                        id="guests"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        value={f.guests || ""}
                        onChange={(e) => set("guests", Number(e.target.value))}
                        className="h-11 w-20 border-x text-center text-lg font-bold outline-none"
                        aria-describedby="guests-help"
                      />
                      <button type="button" aria-label="More guests" onClick={() => set("guests", f.guests + 10)} className="grid size-11 place-items-center rounded-r-xl hover:bg-muted">
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={manor.capacity}
                      step={10}
                      value={Math.min(f.guests, manor.capacity)}
                      onChange={(e) => set("guests", Number(e.target.value))}
                      aria-label="Expected guests"
                      className="min-w-[160px] flex-1 accent-[var(--primary)]"
                    />
                  </div>
                  <p id="guests-help" className={cn("mt-1.5 text-[0.85rem]", f.guests > manor.capacity ? "font-semibold text-destructive" : "text-soft")}>
                    {f.guests > manor.capacity
                      ? `That's more than the hall's capacity of ${manor.capacity}. A coordinator can talk through options.`
                      : `The hall holds up to ${manor.capacity} guests.`}
                  </p>
                  {err("guests")}
                </div>

                <fieldset>
                  <legend className="mb-2.5 font-semibold">Will you use the commercial kitchen?</legend>
                  <div role="radiogroup" className="flex flex-wrap gap-2">
                    {[
                      { v: true, l: "Yes, we'll use the kitchen" },
                      { v: false, l: "No kitchen needed" },
                    ].map((o) => (
                      <button key={String(o.v)} type="button" role="radio" aria-checked={f.kitchen === o.v} onClick={() => set("kitchen", o.v)} className={cn(chip(f.kitchen === o.v), "inline-flex items-center gap-2")}>
                        {o.v && <ChefHat aria-hidden className="size-4" />}
                        {o.l}
                      </button>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[0.85rem] text-soft">Optional. You can decide later.</p>
                </fieldset>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
                <div aria-describedby={errors.date ? "date-err" : undefined}>
                  <p className="mb-2.5 font-semibold">Preferred date</p>
                  <div className="w-fit rounded-2xl border bg-white p-1">
                    <Calendar
                      mode="single"
                      selected={f.date}
                      onSelect={(d) => set("date", d)}
                      disabled={today ? { before: today } : undefined}
                      className="bg-white [--cell-size:--spacing(10)]"
                    />
                  </div>
                  {err("date")}
                  <label className="mt-3 flex items-center gap-2.5 text-[0.92rem]">
                    <input type="checkbox" checked={f.flexible} onChange={(e) => set("flexible", e.target.checked)} className="size-[18px] accent-[var(--primary)]" />
                    My date is flexible
                  </label>
                </div>
                <fieldset aria-describedby={errors.slot ? "slot-err" : undefined}>
                  <legend className="mb-2.5 font-semibold">Time of day</legend>
                  <div role="radiogroup" className="grid grid-cols-2 gap-2">
                    {timeSlots.map((t) => (
                      <button key={t.id} type="button" role="radio" aria-checked={f.slot === t.id} onClick={() => set("slot", t.id)} className={cn(chip(f.slot === t.id), "py-3")}>
                        <span className="block">{t.label}</span>
                        <span className="block text-[0.8rem] font-normal text-muted-foreground">{t.hint}</span>
                      </button>
                    ))}
                  </div>
                  {err("slot")}
                  {f.date && (
                    <p className="mt-4 rounded-2xl bg-mint px-4 py-3 text-[0.92rem]">
                      <b>{fmtDate(f.date)}</b>
                      <br />
                      Availability is confirmed by a coordinator after you send the request.
                    </p>
                  )}
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="r-name" className="mb-1.5 font-semibold">
                    Full name
                  </Label>
                  <Input id="r-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className="h-11 bg-white text-base" />
                  {err("name")}
                </div>
                <div>
                  <Label htmlFor="r-phone" className="mb-1.5 font-semibold">
                    Phone
                  </Label>
                  <Input id="r-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} className="h-11 bg-white text-base" />
                  {err("phone")}
                </div>
                <div>
                  <Label htmlFor="r-email" className="mb-1.5 font-semibold">
                    Email
                  </Label>
                  <Input id="r-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className="h-11 bg-white text-base" />
                  {err("email")}
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="r-notes" className="mb-1.5 font-semibold">
                    Anything else? <span className="font-normal text-soft">(optional)</span>
                  </Label>
                  <Textarea id="r-notes" rows={4} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Seating, décor, catering, accessibility needs…" className="bg-white text-base" />
                </div>
              </div>
            )}

            {step === 3 && (
              <dl className="divide-y rounded-2xl border">
                {[
                  ["Event", f.type, 0],
                  ["Guests", `${f.guests}${f.kitchen === true ? ", using the kitchen" : f.kitchen === false ? ", no kitchen" : ""}`, 0],
                  ["Date", `${fmtDate(f.date)}${f.flexible ? " (flexible)" : ""}`, 1],
                  ["Time", timeSlots.find((t) => t.id === f.slot)?.label ?? "", 1],
                  ["Contact", [f.name, f.phone, f.email].filter(Boolean).join(" · "), 2],
                  ...(f.notes ? [["Notes", f.notes, 2]] : []),
                ].map(([k, v, s]) => (
                  <div key={k as string} className="flex items-start justify-between gap-4 px-4 py-3">
                    <dt className="w-20 shrink-0 text-[0.88rem] text-soft">{k}</dt>
                    <dd className="flex-1 font-semibold">{v}</dd>
                    <button type="button" onClick={() => goTo(s as number)} className="text-[0.85rem] font-semibold text-primary hover:underline">
                      Edit<span className="sr-only"> {k as string}</span>
                    </button>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex items-center justify-between gap-3 border-t pt-5">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="inline-flex min-h-[46px] items-center gap-2 rounded-xl px-3 font-semibold hover:bg-muted">
              <ArrowLeft aria-hidden className="size-4" /> Back
            </button>
          ) : (
            <span className="text-[0.85rem] text-soft">Takes about a minute</span>
          )}
          <button type="submit" className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-white shadow-xs transition-transform hover:-translate-y-px">
            {step < 3 ? (
              <>
                Continue <ArrowRight aria-hidden className="size-4" />
              </>
            ) : (
              <>
                Send request <CalendarCheck aria-hidden className="size-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Summary + call */}
      <aside aria-label="Your request so far" className="flex flex-col gap-4 lg:sticky lg:top-6">
        <div className="rounded-3xl border bg-card p-5 shadow-calm">
          <p className="mb-3 font-bold">Your request</p>
          <ul className="flex flex-col gap-2.5 text-[0.92rem]">
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-mint text-primary">
                <Users className="size-4" />
              </span>
              {f.type ? `${f.type} · ${f.guests} guests` : <span className="text-soft">Event and guests</span>}
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-mint text-primary">
                <CalendarCheck className="size-4" />
              </span>
              {f.date ? (
                `${f.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}${f.slot ? ` · ${timeSlots.find((t) => t.id === f.slot)?.label}` : ""}`
              ) : (
                <span className="text-soft">Date and time</span>
              )}
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-mint text-primary">
                <ChefHat className="size-4" />
              </span>
              {f.kitchen === null ? <span className="text-soft">Kitchen use</span> : f.kitchen ? "Using the kitchen" : "No kitchen"}
            </li>
          </ul>
        </div>
        <div className="rounded-3xl border border-sand-line bg-sand p-5">
          <p className="font-bold">Prefer to talk?</p>
          <p className="mb-3 text-[0.88rem] text-muted-foreground">For reservation questions, call:</p>
          <div className="flex flex-col gap-2">
            {manorContacts.map((c) => (
              <a key={c.tel} href={`tel:${c.tel}`} className="flex items-center justify-between gap-3 rounded-2xl border border-sand-line bg-white px-4 py-3 transition-colors hover:border-primary">
                <span>
                  <b className="block">{c.name}</b>
                  <span className="text-[0.9rem] text-muted-foreground">{c.phone}</span>
                </span>
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary text-white">
                  <Phone className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
