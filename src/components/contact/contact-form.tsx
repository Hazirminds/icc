"use client"

// "Get in touch": the masjid's contact form, plus a topic choice that shows who the message
// would go to. shadcn RadioGroup, Input, Textarea, Label; Aceternity Glowing Effect; Magic UI
// Shimmer Button; Sonner toast; Tabler icons. Prototype: nothing is sent yet.

import { useState } from "react"
import { toast } from "sonner"
import { IconArrowRight, IconCheck, IconRefresh, IconSend } from "@tabler/icons-react"

import { people, topics } from "@/lib/contact-data"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { cn } from "@/lib/utils"

const field = "h-12 rounded-xl bg-white text-base"
const empty = { topic: "general", first: "", last: "", email: "", phone: "", message: "" }

export function ContactForm() {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const to = people.find((p) => p.id === topics.find((t) => t.id === f.topic)?.to) ?? people[3]

  const set = (k: keyof typeof empty, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    setErrors((e) => {
      if (!(k in e)) return e
      const n = { ...e }
      delete n[k]
      return n
    })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!f.first.trim()) er.first = "Enter your first name."
    if (!f.last.trim()) er.last = "Enter your last name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) er.email = "Enter an email address like name@example.com."
    if (!f.message.trim()) er.message = "Write your message."
    setErrors(er)
    const first = Object.keys(er)[0]
    if (first) return document.getElementById(`c-${first}`)?.focus()
    setSent(true)
    toast.success("Message ready", { description: `For ${to.name}, ${to.role}. Preview only: nothing was sent.` })
  }
  const err = (k: string) => (errors[k] ? <p id={`c-${k}-err`} className="mt-1 text-[0.82rem] font-semibold text-destructive">{errors[k]}</p> : null)
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `c-${k}-err` : undefined })

  return (
    <div className="relative rounded-[28px] border p-1.5">
      <GlowingEffect spread={40} glow disabled={false} proximity={70} inactiveZone={0.05} borderWidth={2} />
      <div className="relative rounded-[22px] bg-card p-5 shadow-calm sm:p-7">
        {sent ? (
          <div role="status" className="flex flex-col items-center py-10 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-mint text-primary">
              <IconCheck className="size-8" stroke={2} />
            </span>
            <p className="mt-4 text-[1.5rem] font-extrabold tracking-[-0.02em]">Thank you, {f.first.trim()}</p>
            <p className="mt-1.5 max-w-[46ch] text-muted-foreground">
              Your message would go to {to.name} ({to.role}), who would reply to {f.email.trim()}. This is a design preview, so nothing was sent.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false)
                setF(empty)
              }}
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <IconRefresh aria-hidden className="size-4" /> Write another message
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} aria-labelledby="form-title" className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <h2 id="form-title" className="text-[1.6rem] leading-tight font-extrabold tracking-[-0.03em]">
                Send a message
              </h2>
              <p className="mt-1 text-[0.95rem] text-muted-foreground">Pick a topic and we&rsquo;ll pass it to the right person.</p>
            </div>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-semibold">What is it about?</legend>
              <RadioGroup value={f.topic} onValueChange={(v) => set("topic", v as string)} className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label key={t.id} className={cn("flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-4 text-[0.95rem] font-medium", f.topic === t.id && "border-primary bg-accent")}>
                    <RadioGroupItem value={t.id} /> {t.label}
                  </label>
                ))}
              </RadioGroup>
              <p aria-live="polite" className="mt-2 inline-flex items-center gap-1.5 text-[0.9rem] text-muted-foreground">
                <IconArrowRight aria-hidden className="size-4 text-primary" /> <span>Goes to <b className="text-foreground">{to.name}</b>, {to.role}</span>
              </p>
            </fieldset>
            <div>
              <Label htmlFor="c-first" className="mb-1.5 font-semibold">First name</Label>
              <Input id="c-first" autoComplete="given-name" value={f.first} onChange={(e) => set("first", e.target.value)} {...aria("first")} className={field} />
              {err("first")}
            </div>
            <div>
              <Label htmlFor="c-last" className="mb-1.5 font-semibold">Last name</Label>
              <Input id="c-last" autoComplete="family-name" value={f.last} onChange={(e) => set("last", e.target.value)} {...aria("last")} className={field} />
              {err("last")}
            </div>
            <div>
              <Label htmlFor="c-email" className="mb-1.5 font-semibold">Email</Label>
              <Input id="c-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} className={field} />
              {err("email")}
            </div>
            <div>
              <Label htmlFor="c-phone" className="mb-1.5 font-semibold">
                Phone <span className="font-normal text-muted-foreground">(optional)</span>
              </Label>
              <Input id="c-phone" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} className={field} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="c-message" className="mb-1.5 font-semibold">Your message</Label>
              <Textarea id="c-message" rows={5} value={f.message} onChange={(e) => set("message", e.target.value)} {...aria("message")} className="rounded-xl bg-white text-base" />
              {err("message")}
            </div>
            <div className="flex justify-end sm:col-span-2">
              <ShimmerButton type="submit" background="#0b6b58" shimmerColor="#9fe3cf" borderRadius="14px" className="h-12 px-6 text-base font-semibold">
                <span className="flex items-center gap-2">
                  Send message <IconSend aria-hidden className="size-5" stroke={1.8} />
                </span>
              </ShimmerButton>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
