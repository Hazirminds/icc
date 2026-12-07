"use client"

// Volunteer signup: the masjid's form rebuilt in the page. The nine areas are large selectable
// tiles (shadcn Checkbox), then name, email and phone (all required on the masjid's form).
// Aceternity Glowing Effect on the card, Magic UI Shimmer Button, Sonner toast, Tabler icons.
// Prototype: nothing is sent yet.

import { useState } from "react"
import { toast } from "sonner"
import {
  IconBook2,
  IconBroadcast,
  IconCar,
  IconCheck,
  IconClipboardList,
  IconCoins,
  IconHeartHandshake,
  IconMoonStars,
  IconRefresh,
  IconSend,
  IconTool,
  IconUsersGroup,
} from "@tabler/icons-react"

import { volunteerAreas } from "@/lib/contact-data"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { cn } from "@/lib/utils"

const ICONS = {
  heart: IconCoins,
  moon: IconMoonStars,
  users: IconUsersGroup,
  broadcast: IconBroadcast,
  car: IconCar,
  tool: IconTool,
  book: IconBook2,
  clipboard: IconClipboardList,
  hand: IconHeartHandshake,
} as const

const field = "h-12 rounded-xl bg-white text-base"
const empty = { name: "", email: "", phone: "" }

export function VolunteerForm() {
  const [areas, setAreas] = useState<string[]>([])
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const clear = (k: string) =>
    setErrors((e) => {
      if (!(k in e)) return e
      const n = { ...e }
      delete n[k]
      return n
    })
  const set = (k: keyof typeof empty, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    clear(k)
  }
  const toggle = (id: string, on: boolean) => {
    setAreas((a) => (on ? [...a, id] : a.filter((x) => x !== id)))
    clear("areas")
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!areas.length) er.areas = "Choose at least one way you would like to help."
    if (!f.name.trim()) er.name = "Enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = "Enter an email address like name@example.com."
    if (f.phone.replace(/\D/g, "").length < 10) er.phone = "Enter a phone number with area code."
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(Object.keys(er)[0] === "areas" ? "vol-areas" : `vol-${Object.keys(er)[0]}`)?.focus()
      return
    }
    setSent(true)
    toast.success("Volunteer signup ready", { description: "Preview only: nothing was sent." })
  }
  const err = (k: string) => (errors[k] ? <p id={`vol-${k}-err`} className="mt-1 text-[0.82rem] font-semibold text-destructive">{errors[k]}</p> : null)
  const chosen = volunteerAreas.filter((a) => areas.includes(a.id))

  if (sent)
    return (
      <div role="status" className="flex flex-col items-center rounded-[28px] border bg-card px-6 py-14 text-center shadow-calm">
        <span className="grid size-16 place-items-center rounded-full bg-mint text-primary">
          <IconCheck className="size-8" stroke={2} />
        </span>
        <p className="mt-4 text-[1.6rem] font-extrabold tracking-[-0.02em]">JazakAllah khair, {f.name.trim().split(" ")[0]}</p>
        <p className="mt-1.5 max-w-[48ch] text-muted-foreground">
          The volunteer team would reach you at {f.email.trim()} or {f.phone.trim()} about {chosen.map((a) => a.label).join(", ")}. This is a design preview, so nothing was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false)
            setAreas([])
            setF(empty)
          }}
          className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          <IconRefresh aria-hidden className="size-4" /> Sign up someone else
        </button>
      </div>
    )

  return (
    <form noValidate onSubmit={submit} aria-labelledby="vol-form-title">
      <fieldset aria-describedby={errors.areas ? "vol-areas-err" : "vol-areas-hint"}>
        <legend id="vol-form-title" className="text-[clamp(1.6rem,2.8vw,2.2rem)] leading-tight font-extrabold tracking-[-0.03em]">
          Which of these do you want to volunteer for?
        </legend>
        <p id="vol-areas-hint" className="mt-1.5 text-muted-foreground">
          Choose as many as you like.
        </p>
        <div id="vol-areas" tabIndex={-1} className="mt-5 grid gap-2.5 outline-none sm:grid-cols-2 lg:grid-cols-3">
          {volunteerAreas.map((a) => {
            const Icon = ICONS[a.icon as keyof typeof ICONS]
            const on = areas.includes(a.id)
            return (
              <label
                key={a.id}
                className={cn(
                  "group flex cursor-pointer items-start gap-3.5 rounded-[20px] border bg-white p-4 transition-colors hover:border-primary/50 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
                  on && "border-primary bg-mint/60",
                  errors.areas && "border-destructive/60",
                )}
              >
                <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl transition-colors", on ? "bg-primary text-white" : "bg-mint text-primary")}>
                  <Icon aria-hidden className="size-6" stroke={1.6} />
                </span>
                <span className="flex-1">
                  <span className="block leading-snug font-bold">{a.label}</span>
                  <span className="mt-0.5 block text-[0.9rem] text-muted-foreground">{a.text}</span>
                </span>
                <Checkbox checked={on} onCheckedChange={(v) => toggle(a.id, !!v)} className="mt-1 size-5 rounded-md" />
              </label>
            )
          })}
        </div>
        {err("areas")}
      </fieldset>

      <div className="relative mt-8 rounded-[28px] border p-1.5">
        <GlowingEffect spread={40} glow disabled={false} proximity={70} inactiveZone={0.05} borderWidth={2} />
        <div className="relative grid gap-4 rounded-[22px] bg-card p-5 shadow-calm sm:grid-cols-3 sm:p-7">
          <p className="text-[1.15rem] font-bold sm:col-span-3">How can we reach you?</p>
          <div>
            <Label htmlFor="vol-name" className="mb-1.5 font-semibold">Name</Label>
            <Input id="vol-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "vol-name-err" : undefined} className={field} />
            {err("name")}
          </div>
          <div>
            <Label htmlFor="vol-email" className="mb-1.5 font-semibold">Email</Label>
            <Input id="vol-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "vol-email-err" : undefined} className={field} />
            {err("email")}
          </div>
          <div>
            <Label htmlFor="vol-phone" className="mb-1.5 font-semibold">Phone</Label>
            <Input id="vol-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "vol-phone-err" : undefined} className={field} />
            {err("phone")}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 sm:col-span-3">
            <p aria-live="polite" className="text-[0.92rem] text-muted-foreground">
              {chosen.length ? (
                <>
                  <b className="text-foreground">{chosen.length}</b> {chosen.length === 1 ? "area" : "areas"} chosen
                </>
              ) : (
                "No areas chosen yet"
              )}
            </p>
            <ShimmerButton type="submit" background="#0b6b58" shimmerColor="#9fe3cf" borderRadius="14px" className="h-12 px-6 text-base font-semibold">
              <span className="flex items-center gap-2">
                Sign up to volunteer <IconSend aria-hidden className="size-5" stroke={1.8} />
              </span>
            </ShimmerButton>
          </div>
        </div>
      </div>
    </form>
  )
}
