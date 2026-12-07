"use client"

// Newsletter signup: only the email address, the one field the masjid's mailing list requires.
// shadcn Input + Button, Tabler icons. Prototype: nothing is sent yet.

import { useState } from "react"
import { IconCheck, IconMailFilled } from "@tabler/icons-react"

import { newsletter } from "@/lib/contact-data"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const valid = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim())

export function NewsletterSignup({ id, tone = "light", className }: { id: string; tone?: "light" | "dark"; className?: string }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)
  const dark = tone === "dark"

  if (done)
    return (
      <p role="status" className={cn("flex items-center gap-2.5 rounded-2xl px-4 py-3.5 font-semibold", dark ? "bg-white/10 text-white" : "bg-mint text-primary", className)}>
        <IconCheck aria-hidden className="size-5 shrink-0" stroke={2.2} />
        <span>
          You&rsquo;re on the list as {email.trim()}. <span className="font-normal opacity-80">Preview only: nothing was sent.</span>
        </span>
      </p>
    )

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (!valid(email)) return setError("Enter an email address like name@example.com.")
        setDone(true)
      }}
      className={className}
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <IconMailFilled aria-hidden className={cn("pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2", dark ? "text-white/60" : "text-primary/70")} />
          <Input
            id={id}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (error) setError("")
            }}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : `${id}-note`}
            className={cn("h-12 rounded-xl pl-11 text-base", dark ? "border-white/25 bg-white/10 text-white placeholder:text-white/60" : "bg-white")}
          />
        </div>
        <Button type="submit" className={cn("h-12 rounded-xl px-6 text-base font-semibold", dark && "bg-white text-primary hover:bg-white/90")}>
          Subscribe
        </Button>
      </div>
      {error ? (
        <p id={`${id}-err`} className={cn("mt-1.5 text-[0.84rem] font-semibold", dark ? "text-amber-200" : "text-destructive")}>
          {error}
        </p>
      ) : (
        <p id={`${id}-note`} className={cn("mt-1.5 text-[0.84rem]", dark ? "text-white/70" : "text-muted-foreground")}>
          Just your email. {newsletter.promise}
        </p>
      )}
    </form>
  )
}
