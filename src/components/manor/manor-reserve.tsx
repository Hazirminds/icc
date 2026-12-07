"use client"

// Reserve: shadcn Card + Tabs ("Request a date" / "Talk to a person"), inline shadcn Calendar,
// Select, Input, Label, Avatar; Magic UI Shimmer Button and Particles; Aceternity Hover Border
// Gradient for the call buttons. Tabler icons. Prototype: nothing is sent.

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconCalendarCheck, IconCalendarHeart, IconHeadset, IconPhoneCall, IconPhoneIncoming, IconRefresh, IconShieldCheck, IconSparkles } from "@tabler/icons-react"

import { eventTypes, manor, manorContacts } from "@/lib/manor-data"
import { useNow } from "@/hooks/use-now"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { Particles } from "@/components/ui/particles"
import { BlurFade } from "@/components/ui/blur-fade"
import { useReceptionist } from "@/components/site/receptionist"
import { cn } from "@/lib/utils"

const fmt = (d?: Date) => (d ? d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "")
const field = "h-12 rounded-xl border-[var(--m-line)] bg-white text-base focus-visible:border-[var(--m-rose)] focus-visible:ring-[var(--m-rose)]/20"

export function ManorReserve() {
  const reduce = useReducedMotion()
  const now = useNow(3_600_000)
  const today = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : undefined
  const { connect } = useReceptionist()
  const [date, setDate] = useState<Date | undefined>()
  const [type, setType] = useState("")
  const [guests, setGuests] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!date) er.date = "Pick a date on the calendar."
    if (!name.trim()) er.name = "Enter your name."
    if (!phone.trim()) er.phone = "Enter a phone number."
    setErrors(er)
    if (!Object.keys(er).length) setSent(true)
  }
  const err = (k: string) => (errors[k] ? <p id={`${k}-err`} className="mt-1 text-[0.82rem] font-semibold text-[#b42318]">{errors[k]}</p> : null)

  return (
    <section id="reserve" aria-labelledby="reserve-title" className="relative isolate scroll-mt-20 overflow-hidden py-[clamp(64px,8vw,120px)]">
      <Particles className="absolute inset-0 -z-10" quantity={reduce ? 0 : 60} color="#C6A15B" size={0.5} staticity={60} />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 size-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,218,221,.8),transparent_65%)]" />
      <div className="mx-auto max-w-[1180px] px-[clamp(18px,4vw,64px)]">
        <BlurFade inView className="text-center">
          <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-rose)] uppercase">Reservations</p>
          <h2 id="reserve-title" className="font-display mx-auto mt-2 max-w-[20ch] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-semibold">
            Choose your date, or talk to us
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-[var(--m-muted)]">No payment and no commitment. A coordinator confirms availability with you personally.</p>
        </BlurFade>

        <BlurFade inView delay={0.1}>
          <Card className="mt-10 gap-0 rounded-[32px] border border-[var(--m-line)] bg-white/80 p-2 shadow-[0_30px_80px_-40px_rgba(43,32,38,.45)] ring-0 backdrop-blur-xl sm:p-3">
            <Tabs defaultValue="date">
              <TabsList className="mx-auto mt-2 h-auto w-full max-w-[460px] rounded-full bg-[var(--m-blush)]/60 p-1">
                <TabsTrigger value="date" className="h-11 flex-1 rounded-full text-[0.95rem] font-semibold data-active:bg-white data-active:text-[var(--m-rose-deep)] data-active:shadow-sm">
                  <IconCalendarHeart aria-hidden className="size-5" stroke={1.7} /> Request a date
                </TabsTrigger>
                <TabsTrigger value="talk" className="h-11 flex-1 rounded-full text-[0.95rem] font-semibold data-active:bg-white data-active:text-[var(--m-rose-deep)] data-active:shadow-sm">
                  <IconHeadset aria-hidden className="size-5" stroke={1.7} /> Talk to a person
                </TabsTrigger>
              </TabsList>

              <TabsContent value="date" className="p-3 sm:p-6">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div key="done" role="status" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-10 text-center">
                      <span className="grid size-20 place-items-center rounded-full bg-[var(--m-blush)] text-[var(--m-rose-deep)]">
                        <IconCalendarCheck className="size-10" stroke={1.5} />
                      </span>
                      <p className="font-display mt-5 text-[2.2rem] leading-tight font-semibold">Request ready, {name.split(" ")[0]}</p>
                      <p className="mt-2 text-[1.05rem] text-[var(--m-muted)]">
                        {fmt(date)}
                        {type ? ` · ${type}` : ""}
                        {guests ? ` · about ${guests} guests` : ""}
                      </p>
                      <p className="mt-5 max-w-[48ch] rounded-2xl bg-[var(--m-ivory)] px-5 py-3 text-[0.92rem]">
                        A coordinator would call you at <b>{phone}</b> to confirm. This is a design preview, so nothing was sent.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false)
                          setDate(undefined)
                          setType("")
                          setGuests("")
                          setName("")
                          setPhone("")
                        }}
                        className="mt-5 inline-flex items-center gap-1.5 font-semibold text-[var(--m-rose-deep)] hover:underline"
                      >
                        <IconRefresh aria-hidden className="size-4" /> New request
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" noValidate onSubmit={submit} initial={false} exit={{ opacity: 0 }} className="grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
                      <div>
                        <p id="date-label" className="mb-2 font-semibold">
                          1. Pick a date
                        </p>
                        <div aria-labelledby="date-label" aria-describedby={errors.date ? "date-err" : undefined} className={cn("w-fit rounded-3xl border bg-white p-2", errors.date ? "border-[#b42318]" : "border-[var(--m-line)]")}>
                          {today ? (
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              today={today}
                              defaultMonth={today}
                              disabled={{ before: today }}
                              className="bg-white [--cell-size:--spacing(10)] sm:[--cell-size:--spacing(11)] [&_[data-selected-single=true]]:!bg-[var(--m-rose)] [&_[data-selected-single=true]]:!text-white"
                            />
                          ) : (
                            // The calendar needs today's date, which is only known in the browser.
                            <div className="h-[372px] w-[296px] animate-pulse rounded-2xl bg-[var(--m-ivory)] sm:h-[400px] sm:w-[324px]" />
                          )}
                        </div>
                        {err("date")}
                      </div>
                      <div className="flex flex-col gap-4">
                        <p className="font-semibold">2. Tell us a little</p>
                        <AnimatePresence>
                          {date && (
                            <motion.p
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center gap-2 rounded-2xl bg-[var(--m-blush)]/60 px-4 py-3 font-semibold text-[var(--m-rose-deep)]"
                            >
                              <IconCalendarHeart aria-hidden className="size-5" stroke={1.7} /> {fmt(date)}
                            </motion.p>
                          )}
                        </AnimatePresence>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <Label htmlFor="m-type" className="mb-1.5 font-semibold">
                              Event <span className="font-normal text-[var(--m-muted)]">(optional)</span>
                            </Label>
                            <Select value={type} onValueChange={(v) => setType((v as string) ?? "")}>
                              <SelectTrigger id="m-type" className={cn(field, "w-full px-3.5 data-[size=default]:h-12")}>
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
                            <Label htmlFor="m-guests" className="mb-1.5 font-semibold">
                              Guests <span className="font-normal text-[var(--m-muted)]">(optional)</span>
                            </Label>
                            <Input id="m-guests" type="number" inputMode="numeric" min={1} placeholder={`Up to ${manor.capacity}`} value={guests} onChange={(e) => setGuests(e.target.value)} className={field} />
                            {Number(guests) > manor.capacity && <p className="mt-1 text-[0.82rem] font-semibold text-[#b42318]">The hall holds up to {manor.capacity}.</p>}
                          </div>
                          <div>
                            <Label htmlFor="m-name" className="mb-1.5 font-semibold">Your name</Label>
                            <Input id="m-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={field} />
                            {err("name")}
                          </div>
                          <div>
                            <Label htmlFor="m-phone" className="mb-1.5 font-semibold">Phone</Label>
                            <Input id="m-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} className={field} />
                            {err("phone")}
                          </div>
                        </div>
                        <ul className="grid gap-2.5 rounded-2xl bg-[var(--m-ivory)] p-4 text-[0.92rem] sm:grid-cols-2">
                          <li className="flex items-center gap-2.5">
                            <IconShieldCheck aria-hidden className="size-5 shrink-0 text-[var(--m-rose)]" stroke={1.6} /> No payment or deposit now
                          </li>
                          <li className="flex items-center gap-2.5">
                            <IconPhoneCall aria-hidden className="size-5 shrink-0 text-[var(--m-rose)]" stroke={1.6} /> A coordinator calls to confirm
                          </li>
                          <li className="flex items-center gap-2.5 sm:col-span-2">
                            <IconSparkles aria-hidden className="size-5 shrink-0 text-[var(--m-rose)]" stroke={1.6} />
                            <span>
                              Questions first?{" "}
                              <button type="button" onClick={() => connect("hall")} className="font-semibold text-[var(--m-rose-deep)] underline-offset-4 hover:underline">
                                Ask the receptionist
                              </button>
                            </span>
                          </li>
                        </ul>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                          <p className="text-[0.85rem] text-[var(--m-muted)]">Takes under a minute.</p>
                          <ShimmerButton type="submit" background="linear-gradient(110deg,#8e3a52,#b4536d)" shimmerColor="#f4e4bf" borderRadius="999px" className="h-13 px-7 text-[1.02rem] font-bold">
                            <span className="flex items-center gap-2">
                              Request this date <IconCalendarCheck aria-hidden className="size-5" stroke={1.8} />
                            </span>
                          </ShimmerButton>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </TabsContent>

              <TabsContent value="talk" className="p-3 sm:p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {manorContacts.map((c, i) => (
                    <motion.div
                      key={c.tel}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex flex-col gap-5 rounded-3xl border border-[var(--m-line)] bg-white p-6"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="size-14">
                          <AvatarFallback className="font-display bg-[var(--m-blush)] text-[1.3rem] font-semibold text-[var(--m-rose-deep)]">
                            {c.name.replace("Br. ", "").split(" ").map((w) => w[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-[1.15rem] font-semibold">{c.name}</p>
                          <p className="text-[var(--m-muted)]">Hall reservations · {c.phone}</p>
                        </div>
                      </div>
                      <HoverBorderGradient as="a" href={`tel:${c.tel}`} containerClassName="w-full rounded-full [--hbg:#8e3a52]" className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--m-rose-deep)] font-semibold text-white">
                        <IconPhoneCall aria-hidden className="size-5" stroke={1.7} /> Call {c.name.replace("Br. ", "")}
                      </HoverBorderGradient>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-3xl bg-[var(--m-ivory)] p-5 sm:flex-row">
                  <p className="flex items-center gap-3 text-[0.98rem]">
                    <IconPhoneIncoming aria-hidden className="size-6 shrink-0 text-[var(--m-rose)]" stroke={1.6} />
                    Busy right now? The receptionist can take your number for a call back.
                  </p>
                  <button type="button" onClick={() => connect("hall")} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-[var(--m-line)] bg-white px-5 font-semibold hover:border-[var(--m-rose)]">
                    <IconHeadset aria-hidden className="size-5 text-[var(--m-rose)]" stroke={1.7} /> Request a call back
                  </button>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </BlurFade>
      </div>
    </section>
  )
}
