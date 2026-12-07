"use client"

// Simple reservation: one short "Request a date" card, and a "Talk to a person" card that routes
// the call to the hall coordinators. Built from shadcn Card, Popover + Calendar, Select, Input, Label,
// and Magic UI Shimmer Button. Prototype: nothing is sent.

import { useState } from "react"
import { CalendarCheck, CalendarDays, Headset, PhoneCall, RotateCcw, UserRound } from "lucide-react"

import { eventTypes, manor, manorContacts } from "@/lib/manor-data"
import { useNow } from "@/hooks/use-now"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { cn } from "@/lib/utils"
import { useReceptionist } from "./receptionist"

const fmt = (d?: Date) => (d ? d.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" }) : "")

export function SimpleReservation() {
  const now = useNow(3_600_000)
  const today = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : undefined
  const { connect } = useReceptionist()
  const [date, setDate] = useState<Date | undefined>()
  const [dateOpen, setDateOpen] = useState(false)
  const [type, setType] = useState<string>("")
  const [guests, setGuests] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!date) er.date = "Pick a date."
    if (!name.trim()) er.name = "Enter your name."
    if (!phone.trim()) er.phone = "Enter a phone number."
    setErrors(er)
    if (Object.keys(er).length === 0) setSent(true)
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-[0.82rem] font-semibold text-destructive">{errors[k]}</p>
  const field = "h-12 rounded-xl bg-white text-base"

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      {/* Request a date */}
      <Card className="rounded-3xl py-0 shadow-calm ring-0">
        {sent ? (
          <CardContent role="status" className="flex flex-col items-center px-6 py-10 text-center">
            <span className="mb-4 grid size-16 place-items-center rounded-full bg-mint text-primary">
              <CalendarCheck className="size-8" />
            </span>
            <p className="text-[1.45rem] font-extrabold tracking-[-0.03em]">Request ready, {name.split(" ")[0]}</p>
            <p className="mt-1.5 text-muted-foreground">
              {fmt(date)}
              {type ? ` · ${type}` : ""}
              {guests ? ` · about ${guests} guests` : ""}
            </p>
            <p className="mt-4 max-w-[46ch] rounded-2xl bg-sand px-4 py-3 text-[0.92rem]">
              A coordinator would call you at {phone} to confirm availability. This is a design preview, so nothing was sent.
            </p>
            <button type="button" onClick={() => { setSent(false); setDate(undefined); setType(""); setGuests(""); setName(""); setPhone("") }} className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-primary hover:underline">
              <RotateCcw aria-hidden className="size-4" /> New request
            </button>
          </CardContent>
        ) : (
          <>
            <CardHeader className="px-6 pt-6">
              <CardTitle className="text-[1.35rem] font-extrabold tracking-[-0.02em]">Request a date</CardTitle>
              <CardDescription className="text-[0.95rem]">Pick a date and leave your number. A coordinator confirms availability with you.</CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="res-date" className="mb-1.5 font-semibold">Date</Label>
                  <Popover open={dateOpen} onOpenChange={setDateOpen}>
                    <PopoverTrigger
                      id="res-date"
                      aria-describedby={errors.date ? "date-err" : undefined}
                      className={cn(field, "flex w-full items-center gap-2.5 border border-input px-3.5 text-left", !date && "text-muted-foreground", errors.date && "border-destructive")}
                    >
                      <CalendarDays aria-hidden className="size-5 text-primary" />
                      {date ? fmt(date) : "Choose a date"}
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-auto p-1">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(d) => {
                          setDate(d)
                          setDateOpen(false)
                        }}
                        disabled={today ? { before: today } : undefined}
                        className="[--cell-size:--spacing(10)]"
                      />
                    </PopoverContent>
                  </Popover>
                  {err("date")}
                </div>
                <div>
                  <Label htmlFor="res-type" className="mb-1.5 font-semibold">Event <span className="font-normal text-soft">(optional)</span></Label>
                  <Select value={type} onValueChange={(v) => setType((v as string) ?? "")}>
                    <SelectTrigger id="res-type" className={cn(field, "w-full px-3.5 data-[size=default]:h-12")}>
                      <SelectValue placeholder="Type of event" />
                    </SelectTrigger>
                    <SelectContent>
                      {eventTypes.map((t) => (
                        <SelectItem key={t} value={t} className="py-2 text-[0.95rem]">
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="res-guests" className="mb-1.5 font-semibold">Guests <span className="font-normal text-soft">(optional)</span></Label>
                  <Input id="res-guests" type="number" inputMode="numeric" min={1} max={manor.capacity} placeholder={`Up to ${manor.capacity}`} value={guests} onChange={(e) => setGuests(e.target.value)} className={field} />
                  {Number(guests) > manor.capacity && <p className="mt-1 text-[0.82rem] font-semibold text-destructive">The hall holds up to {manor.capacity}.</p>}
                </div>
                <div>
                  <Label htmlFor="res-name" className="mb-1.5 font-semibold">Your name</Label>
                  <Input id="res-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={field} />
                  {err("name")}
                </div>
                <div>
                  <Label htmlFor="res-phone" className="mb-1.5 font-semibold">Phone</Label>
                  <Input id="res-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} className={field} />
                  {err("phone")}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2">
                  <p className="text-[0.85rem] text-soft">No payment now. Takes under a minute.</p>
                  <ShimmerButton type="submit" background="#0B6B58" shimmerColor="#9FE3CF" borderRadius="14px" className="h-12 px-6 text-base font-bold">
                    <span className="flex items-center gap-2">
                      Request this date <CalendarCheck aria-hidden className="size-5" />
                    </span>
                  </ShimmerButton>
                </div>
              </form>
            </CardContent>
          </>
        )}
      </Card>

      {/* Talk to a person */}
      <Card className="rounded-3xl border border-sand-line bg-sand py-0 ring-0">
        <CardHeader className="px-6 pt-6">
          <CardTitle className="flex items-center gap-2 text-[1.35rem] font-extrabold tracking-[-0.02em]">
            <Headset aria-hidden className="size-6 text-primary" /> Talk to a person
          </CardTitle>
          <CardDescription className="text-[0.95rem]">Reservation questions go straight to our hall coordinators.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 px-6 pb-6">
          {manorContacts.map((c) => (
            <div key={c.tel} className="flex items-center gap-3 rounded-2xl border border-sand-line bg-white p-3.5">
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-primary">
                <UserRound className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <b className="block">{c.name}</b>
                <span className="text-[0.9rem] text-muted-foreground">{c.phone}</span>
              </span>
              <a href={`tel:${c.tel}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-3.5 font-semibold text-white">
                <PhoneCall aria-hidden className="size-4" /> Call
              </a>
            </div>
          ))}
          <button type="button" onClick={() => connect("hall")} className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-sand-line bg-white font-semibold transition-colors hover:border-primary">
            <Headset aria-hidden className="size-5 text-primary" /> Ask the receptionist to connect you
          </button>
          <p className="text-[0.82rem] text-muted-foreground">The receptionist can also take your number for a call back.</p>
        </CardContent>
      </Card>
    </div>
  )
}
