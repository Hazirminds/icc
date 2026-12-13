"use client"

// Feedback tab on the right edge of every page. Visitors can share feedback or report a problem
// (an error, a broken image, wrong information) and attach a screenshot. The page address, browser
// and any script errors seen on the page are included automatically. Prototype: nothing is sent yet.

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { IconBug, IconCheck, IconMessage2, IconPhoto, IconPhotoX, IconX } from "@tabler/icons-react"

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const KINDS = [
  { id: "idea", label: "Share feedback", hint: "An idea or something you liked", Icon: IconMessage2 },
  { id: "bug", label: "Something isn't working", hint: "An error, a button or a form", Icon: IconBug },
  { id: "content", label: "Image or information problem", hint: "A broken image or wrong details", Icon: IconPhotoX },
] as const

const MAX_MB = 5

export function FeedbackButton() {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState<string>("idea")
  const [message, setMessage] = useState("")
  const [email, setEmail] = useState("")
  const [shot, setShot] = useState<{ name: string; url: string } | null>(null)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const errors = useRef<string[]>([])
  const fileRef = useRef<HTMLInputElement>(null)

  // Remember script errors on this page so a report can include them.
  useEffect(() => {
    const onError = (e: ErrorEvent) => errors.current.push(e.message)
    const onReject = (e: PromiseRejectionEvent) => errors.current.push(String(e.reason))
    window.addEventListener("error", onError)
    window.addEventListener("unhandledrejection", onReject)
    return () => {
      window.removeEventListener("error", onError)
      window.removeEventListener("unhandledrejection", onReject)
    }
  }, [])

  const reset = () => {
    setKind("idea")
    setMessage("")
    setEmail("")
    if (shot) URL.revokeObjectURL(shot.url)
    setShot(null)
    setError("")
    setSent(false)
  }

  const pickFile = (f?: File) => {
    if (!f) return
    if (!f.type.startsWith("image/")) return setError("Please attach an image, such as a screenshot.")
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Please attach an image under ${MAX_MB} MB.`)
    if (shot) URL.revokeObjectURL(shot.url)
    setShot({ name: f.name, url: URL.createObjectURL(f) })
    setError("")
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) {
      setError("Tell us a little about it.")
      document.getElementById("fb-message")?.focus()
      return
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("That email doesn't look right. Leave it empty if you prefer.")
      document.getElementById("fb-email")?.focus()
      return
    }
    setSent(true)
    toast.success("Thank you for the feedback", { description: "Preview only: nothing was sent." })
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Send feedback or report a problem"
        className="fixed top-1/2 right-0 z-[45] flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-l-2xl border border-r-0 border-white/15 bg-foreground px-2.5 py-4 text-white shadow-[-8px_8px_24px_-12px_rgba(16,24,40,.5)] transition-[padding] hover:pr-3.5 max-sm:px-2 max-sm:py-3"
      >
        <IconMessage2 aria-hidden className="size-[18px] shrink-0" stroke={1.8} />
        <span className="text-[0.82rem] font-semibold tracking-[0.02em] [writing-mode:vertical-rl] max-sm:text-[0.75rem]">Feedback</span>
      </button>

      <Sheet
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          if (!o && sent) reset()
        }}
      >
        <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-[440px]">
          <div className="border-b px-6 py-5">
            <SheetTitle className="text-[1.25rem] font-extrabold tracking-[-0.02em]">Feedback</SheetTitle>
            <SheetDescription className="mt-1 text-[0.92rem]">Tell us what you think, or report a problem on this page.</SheetDescription>
          </div>

          {sent ? (
            <div role="status" className="flex flex-col items-center px-6 py-14 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-mint text-primary">
                <IconCheck className="size-7" stroke={2} />
              </span>
              <p className="mt-4 text-[1.3rem] font-extrabold">Thank you</p>
              <p className="mt-1 max-w-[34ch] text-muted-foreground">
                {email ? `We'd reply to ${email.trim()} if we need more details.` : "Your note helps us improve the site."} This is a design preview, so nothing was sent.
              </p>
              <Button type="button" variant="outline" className="mt-6 h-11 rounded-full px-5" onClick={reset}>
                Send another
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="flex flex-col gap-5 px-6 py-5">
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">What is it about?</legend>
                <RadioGroup value={kind} onValueChange={(v) => setKind(v as string)} className="flex flex-col gap-2">
                  {KINDS.map(({ id, label, hint, Icon }) => (
                    <label key={id} className={cn("flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5", kind === id && "border-primary bg-accent")}>
                      <RadioGroupItem value={id} aria-label={label} />
                      <Icon aria-hidden className="size-5 shrink-0 text-primary" stroke={1.7} />
                      <span>
                        <span className="block font-semibold">{label}</span>
                        <span className="block text-[0.85rem] text-muted-foreground">{hint}</span>
                      </span>
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>

              <div>
                <Label htmlFor="fb-message" className="mb-1.5 font-semibold">
                  {kind === "idea" ? "Your feedback" : "What happened?"}
                </Label>
                <Textarea
                  id="fb-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (error) setError("")
                  }}
                  placeholder={kind === "idea" ? "What would make the site better?" : "What were you trying to do, and what went wrong?"}
                  aria-invalid={!!error && !message.trim()}
                  className="rounded-xl bg-white text-base"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-semibold">
                  Screenshot <span className="font-normal text-muted-foreground">(optional)</span>
                </span>
                {shot ? (
                  <div className="flex items-center gap-3 rounded-xl border bg-white p-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.url} alt="Attached screenshot" className="size-14 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1 truncate text-[0.9rem]">{shot.name}</span>
                    <button
                      type="button"
                      aria-label="Remove screenshot"
                      onClick={() => {
                        URL.revokeObjectURL(shot.url)
                        setShot(null)
                      }}
                      className="grid size-10 place-items-center rounded-full hover:bg-muted"
                    >
                      <IconX aria-hidden className="size-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      pickFile(e.dataTransfer.files?.[0])
                    }}
                    className="flex min-h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed bg-white p-4 text-center text-[0.9rem] text-muted-foreground hover:border-primary has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
                  >
                    <IconPhoto aria-hidden className="size-6 text-primary" stroke={1.6} />
                    <span>
                      <b className="text-foreground">Choose an image</b> or drop it here
                    </span>
                    <span className="text-[0.8rem]">PNG or JPG, up to {MAX_MB} MB</span>
                    <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
                  </label>
                )}
              </div>

              <div>
                <Label htmlFor="fb-email" className="mb-1.5 font-semibold">
                  Email <span className="font-normal text-muted-foreground">(optional, if you&rsquo;d like a reply)</span>
                </Label>
                <Input id="fb-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 rounded-xl bg-white text-base" />
              </div>

              {error && (
                <p role="alert" className="text-[0.88rem] font-semibold text-destructive">
                  {error}
                </p>
              )}

              <p className="text-[0.82rem] text-muted-foreground">We include the page address and your browser type so we can find the problem. Never share passwords or payment details here.</p>

              <Button type="submit" className="h-12 rounded-full text-base font-semibold">
                Send feedback
              </Button>
            </form>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
