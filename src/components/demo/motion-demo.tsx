"use client"

// Eleven animation and motion styles on one page, each with ICC content, so the board can try them.
// Built from Magic UI (Blur Fade, Text Animate, Typing Animation, Word Rotate, Number Ticker, Magic
// Card), Aceternity (Glowing Effect via CardGlow), shadcn (Button, Skeleton, Switch) and Motion.

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { IconArrowRight, IconHeart, IconHeartFilled, IconX } from "@tabler/icons-react"

import { BlurFade } from "@/components/ui/blur-fade"
import { TextAnimate } from "@/components/ui/text-animate"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { WordRotate } from "@/components/ui/word-rotate"
import { NumberTicker } from "@/components/ui/number-ticker"
import { MagicCard } from "@/components/ui/magic-card"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { CardGlow } from "@/components/site/card-glow"
import { PageGlow } from "@/components/site/page-glow"
import { SectionNav } from "@/components/site/section-nav"
import { about } from "@/lib/about-data"
import { events } from "@/lib/events-data"

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

const SECTIONS = [
  { id: "hover", label: "1 Hover" },
  { id: "reveal", label: "2 Reveal" },
  { id: "shared", label: "3 Grow into page" },
  { id: "pages", label: "4 Page transition" },
  { id: "micro", label: "5 Micro" },
  { id: "text", label: "6 Text" },
  { id: "magnetic", label: "7 Magnetic" },
  { id: "spotlight", label: "8 Spotlight" },
  { id: "skeleton", label: "9 Skeleton" },
  { id: "icons", label: "10 Animated icons" },
  { id: "reduced", label: "11 Reduced motion" },
]

const PROGRAMS = about.programs.filter((p) => p.poster).slice(0, 6)

function Intro({ n, title, what, use }: { n: number; title: string; what: string; use: string }) {
  return (
    <div className="max-w-[70ch]">
      <p className="text-[0.95rem] font-semibold text-primary">Style {n}</p>
      <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.4rem)] leading-tight font-extrabold tracking-[-0.03em]">{title}</h2>
      <p className="mt-2 text-[1.05rem] text-muted-foreground">{what}</p>
      <p className="mt-1 text-[0.95rem]">
        <b>Where it helps:</b> {use}
      </p>
    </div>
  )
}

/* 3. A card that grows into its own full page (shared-element transition with Motion layoutId) */
function GrowIntoPage() {
  const [open, setOpen] = useState<number | null>(null)
  const p = open === null ? null : PROGRAMS[open]
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])
  return (
    <>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {PROGRAMS.map((pr, i) => (
          <li key={pr.title}>
            <motion.button layoutId={`prog-${i}`} type="button" onClick={() => setOpen(i)} aria-haspopup="dialog" className="block w-full overflow-hidden rounded-2xl border bg-white text-left">
              <motion.span layoutId={`prog-img-${i}`} className="relative block aspect-[4/5] bg-muted">
                <Image src={pr.poster!} alt="" fill sizes="240px" className="object-cover" />
              </motion.span>
              <motion.span layoutId={`prog-t-${i}`} className="block p-2.5 text-[0.9rem] leading-snug font-semibold">
                {pr.title}
              </motion.span>
            </motion.button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {p && open !== null && (
          <div className="fixed inset-0 z-[90] grid place-items-center p-3 sm:p-8" role="dialog" aria-modal="true" aria-label={p.title}>
            <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} />
            <motion.div layoutId={`prog-${open}`} className="relative grid max-h-[90svh] w-full max-w-[900px] overflow-hidden rounded-[28px] bg-white md:grid-cols-2">
              <motion.div layoutId={`prog-img-${open}`} className="relative min-h-[320px] bg-[#eef1f1]">
                <Image src={p.poster!} alt={`Flyer: ${p.title}`} fill sizes="450px" className="object-contain p-3" />
              </motion.div>
              <div className="flex flex-col gap-3 p-6 sm:p-8">
                <motion.h3 layoutId={`prog-t-${open}`} className="text-[1.6rem] leading-tight font-bold">
                  {p.title}
                </motion.h3>
                <p className="font-semibold text-primary">{p.when}</p>
                {p.text && <p className="text-muted-foreground">{p.text}</p>}
                <Button onClick={() => setOpen(null)} variant="outline" className="mt-auto w-fit rounded-full">
                  <IconX aria-hidden className="size-4" /> Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

/* 4. Page transition: the browser's View Transitions API cross-fades and slides between two "pages" */
function PageTransition() {
  const [page, setPage] = useState<"prayer" | "events">("prayer")
  const go = (next: "prayer" | "events") => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void }
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(() => setPage(next))
    else setPage(next)
  }
  return (
    <div className="mt-6 overflow-hidden rounded-[28px] border bg-white">
      <div className="flex gap-2 border-b p-3">
        <Button variant={page === "prayer" ? "default" : "outline"} className="rounded-full" onClick={() => go("prayer")} aria-pressed={page === "prayer"}>
          Prayer times
        </Button>
        <Button variant={page === "events" ? "default" : "outline"} className="rounded-full" onClick={() => go("events")} aria-pressed={page === "events"}>
          Events
        </Button>
      </div>
      <div className="relative h-[260px]" style={{ viewTransitionName: "demo-page" }}>
        <Image src={page === "prayer" ? "/media/photo-m-prayer.webp" : "/media/photo-m-programs.webp"} alt="" fill sizes="1400px" className="object-cover" />
        <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.65),transparent)]" />
        <p className="absolute bottom-6 left-6 text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold text-white">{page === "prayer" ? "Prayer times" : "Events"}</p>
      </div>
    </div>
  )
}

/* 5. Micro-interactions: a heart that pops, a tick that draws itself, a toggle that springs */
function Micro() {
  const [liked, setLiked] = useState(false)
  const [done, setDone] = useState(false)
  const [remind, setRemind] = useState(false)
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-white p-6 text-center">
        <motion.button
          type="button"
          aria-pressed={liked}
          aria-label={liked ? "Remove from favourites" : "Save to favourites"}
          onClick={() => setLiked((l) => !l)}
          whileTap={{ scale: 0.8 }}
          className="grid size-14 place-items-center rounded-full bg-mint text-primary"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={String(liked)} initial={{ scale: 0.3, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.3 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
              {liked ? <IconHeartFilled className="size-7" /> : <IconHeart className="size-7" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <p className="text-[0.95rem]">Save a program to your favourites</p>
      </div>
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-white p-6 text-center">
        <button type="button" onClick={() => setDone((d) => !d)} aria-pressed={done} className="grid size-14 place-items-center rounded-full bg-primary text-white">
          <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
            <motion.path
              d="M5 12.5l4.5 4.5L19 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: done ? 1 : 0 }}
              transition={{ duration: 0.45 }}
            />
          </svg>
          <span className="sr-only">{done ? "Registered" : "Register"}</span>
        </button>
        <p className="text-[0.95rem]">{done ? "Registered for the next gathering" : "Tap to register"}</p>
      </div>
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-white p-6 text-center">
        <label className="flex items-center gap-3 text-[0.95rem] font-semibold">
          <Switch checked={remind} onCheckedChange={setRemind} /> Remind me before Jumuʼah
        </label>
        <p className="text-[0.95rem] text-muted-foreground">{remind ? "We'll remind you on Fridays (demo only)." : "The switch springs across."}</p>
      </div>
    </div>
  )
}

/* 7. Magnetic button: leans toward the pointer, springs back when it leaves */
function Magnetic({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  return (
    <motion.div
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.35)
        y.set((e.clientY - r.top - r.height / 2) * 0.35)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className="inline-block p-6"
    >
      {children}
    </motion.div>
  )
}

/* 9. Skeleton: grey shapes while the content loads (shadcn Skeleton) */
function SkeletonDemo() {
  const [loading, setLoading] = useState(true)
  const t = useRef(0)
  const reload = () => {
    setLoading(true)
    window.clearTimeout(t.current)
    t.current = window.setTimeout(() => setLoading(false), 1800)
  }
  useEffect(() => {
    t.current = window.setTimeout(() => setLoading(false), 1800)
    return () => window.clearTimeout(t.current)
  }, [])
  const items = events.filter((e) => e.image).slice(0, 3)
  return (
    <>
      <Button onClick={reload} variant="outline" className="mt-5 rounded-full">
        Load again
      </Button>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3" aria-busy={loading} aria-live="polite">
        {items.map((e) => (
          <li key={e.id} className="overflow-hidden rounded-2xl border bg-white">
            {loading ? (
              <>
                <Skeleton className="aspect-[4/3] w-full rounded-none" />
                <div className="space-y-2 p-4">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </>
            ) : (
              <>
                <span className="relative block aspect-[4/3] bg-muted">
                  <Image src={e.image!} alt="" fill sizes="400px" className="object-cover" />
                </span>
                <div className="p-4">
                  <b className="line-clamp-1">{e.title}</b>
                  <p className="text-[0.9rem] text-muted-foreground">{e.when}</p>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

/* 10. Animated icons: simple line icons that draw and move (Motion on SVG); a designer's
       Lottie or Rive files would slot in the same places */
function AnimatedIcons() {
  const [play, setPlay] = useState(0)
  const draw = { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.4, ease: "easeInOut" as const } }
  return (
    <>
      <Button onClick={() => setPlay((p) => p + 1)} variant="outline" className="mt-5 rounded-full">
        Play again
      </Button>
      <div key={play} className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Masjid", paths: ["M4 21h16", "M6 21v-8a6 6 0 0 1 12 0v8", "M12 3v4", "M10 21v-4a2 2 0 0 1 4 0v4"] },
          { label: "Prayer time", paths: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18", "M12 7v5l3 2"] },
          { label: "Giving", paths: ["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"] },
        ].map((ic) => (
          <div key={ic.label} className="flex flex-col items-center gap-3 rounded-2xl border bg-white p-6">
            <svg viewBox="0 0 24 24" className="size-16 text-primary" aria-hidden>
              {ic.paths.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  {...draw}
                  transition={{ ...draw.transition, delay: i * 0.25 }}
                />
              ))}
            </svg>
            <p className="font-semibold">{ic.label}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export function MotionDemo() {
  const reduce = useReducedMotion()
  const [calm, setCalm] = useState(false)
  useEffect(() => {
    if (calm) document.documentElement.dataset.demoCalm = "1"
    else delete document.documentElement.dataset.demoCalm
    return () => {
      delete document.documentElement.dataset.demoCalm
    }
  }, [calm])

  return (
    <MotionConfig reducedMotion={calm ? "always" : "user"}>
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        <section className={`${wrap} pt-6 pb-8 md:pt-10`}>
          <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Home
            </Link>
            <span aria-hidden className="px-1.5">
              /
            </span>
            <span aria-current="page">Animation and motion</span>
          </nav>
          <h1 className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">Animation and motion</h1>
          <p className="mt-3 max-w-[64ch] text-[1.1rem] text-muted-foreground">
            Eleven ways modern sites use motion, each with ICC content. Hover, tap and try them, then tell us which fit the masjid.
          </p>
        </section>

        <div className={`${wrap} sticky top-[92px] z-20`}>
          <SectionNav sections={SECTIONS} />
        </div>

        {/* 1 */}
        <section id="hover" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={1}
            title="Hover lift, shine and glow"
            what="Cards lift with a soft shadow and a light line follows the pointer around the edge; green buttons get a sheen."
            use="Every card and main button. Already on the site."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Prayer times", "Iqra Academy", "Donate"].map((t) => (
              <div key={t} className="card-elevate rounded-[26px] border bg-white p-6">
                <CardGlow />
                <b className="text-[1.2rem]">{t}</b>
                <p className="mt-1 text-muted-foreground">Move your pointer over this card.</p>
              </div>
            ))}
          </div>
          <Button className="mt-5 h-12 rounded-full px-6">
            A green button with a sheen <IconArrowRight aria-hidden className="size-5" />
          </Button>
        </section>

        {/* 2 */}
        <section id="reveal" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro n={2} title="Gentle reveal" what="Content fades and rises softly as it comes onto the screen, one item after another." use="Lists of programs, steps and cards." />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {about.programs.slice(0, 8).map((p, i) => (
              <li key={p.title}>
                <BlurFade inView delay={0.05 * i}>
                  <div className="rounded-2xl border bg-white p-4">
                    <b>{p.title}</b>
                    <p className="text-[0.9rem] text-muted-foreground">{p.when}</p>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ul>
        </section>

        {/* 3 */}
        <section id="shared" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={3}
            title="A card grows into its page"
            what="Tap a program: the card itself grows smoothly into a full view, and shrinks back when you close it."
            use="Programs, events, staff profiles."
          />
          <GrowIntoPage />
        </section>

        {/* 4 */}
        <section id="pages" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={4}
            title="Page transitions"
            what="Moving between pages cross-fades instead of a hard cut, using the browser's View Transitions feature. Switch between the two here."
            use="Moving between any pages of the site."
          />
          <PageTransition />
        </section>

        {/* 5 */}
        <section id="micro" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={5}
            title="Micro-interactions"
            what="Small, quick responses that confirm what you did: a heart pops, a tick draws itself, a switch springs across."
            use="Favourites, registrations, reminders, copy buttons."
          />
          <Micro />
        </section>

        {/* 6 */}
        <section id="text" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={6}
            title="Text effects"
            what="Words that appear one by one, text that types itself, a word that changes in place, and numbers that count up."
            use="Page titles, the home page, key facts."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border bg-white p-6">
              <TextAnimate animation="blurInUp" by="word" className="text-[1.6rem] leading-tight font-bold">
                A place of worship for Cary since 2004
              </TextAnimate>
              <p className="mt-2 text-[0.9rem] text-muted-foreground">Word by word</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <TypingAnimation className="text-[1.6rem] leading-tight font-bold" words={["Welcome to the Islamic Center of Cary", "Ask about prayer times", "Book Le Crystal Manor"]} loop />
              <p className="mt-2 text-[0.9rem] text-muted-foreground">Typing</p>
            </div>
            <div className="rounded-2xl border bg-white p-6">
              <p className="text-[1.6rem] leading-tight font-bold">
                Join us for <WordRotate className="inline-block text-primary" words={["Jumuʼah", "Sunday school", "youth nights", "a masjid tour"]} />
              </p>
              <p className="mt-2 text-[0.9rem] text-muted-foreground">A word that changes in place</p>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-2xl border bg-white p-6 text-center">
              <div>
                <NumberTicker value={2004} startValue={1990} className="text-[2rem] font-extrabold" />
                <p className="text-[0.85rem] text-muted-foreground">Founded</p>
              </div>
              <div>
                <NumberTicker value={350} className="text-[2rem] font-extrabold" />
                <p className="text-[0.85rem] text-muted-foreground">Hall guests</p>
              </div>
              <div>
                <NumberTicker value={events.length} className="text-[2rem] font-extrabold" />
                <p className="text-[0.85rem] text-muted-foreground">Events listed</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7 */}
        <section id="magnetic" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={7}
            title="Magnetic buttons"
            what="The button leans toward your pointer as you come close and springs back when you leave."
            use="One important button, such as Donate. Best used sparingly."
          />
          <Magnetic>
            <Button className="h-14 rounded-full px-8 text-[1.05rem]">Donate to the masjid</Button>
          </Magnetic>
        </section>

        {/* 8 */}
        <section id="spotlight" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro n={8} title="Cursor spotlight" what="A soft light follows your pointer across the card, like a torch on a wall (Magic UI Magic Card)." use="Feature cards and the Donate options." />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {["Zakat and sadaqah", "The fundraising dinner"].map((t) => (
              <MagicCard key={t} className="rounded-[26px]" gradientColor="color-mix(in srgb, var(--primary) 18%, transparent)">
                <div className="p-8">
                  <b className="text-[1.3rem]">{t}</b>
                  <p className="mt-1 text-muted-foreground">Move your pointer across this card.</p>
                </div>
              </MagicCard>
            ))}
          </div>
        </section>

        {/* 9 */}
        <section id="skeleton" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={9}
            title="Skeleton loaders"
            what="Grey shapes show where content will appear while it loads, so the page never looks empty or jumps around."
            use="Events, prayer times and anything fetched live."
          />
          <SkeletonDemo />
        </section>

        {/* 10 */}
        <section id="icons" className={`${wrap} scroll-mt-44 pt-14`}>
          <Intro
            n={10}
            title="Animated icons"
            what="Icons that draw themselves or move a little. These are simple line drawings; a designer's Lottie or Rive animations could take their place."
            use="Empty states, success screens, the home page."
          />
          <AnimatedIcons />
        </section>

        {/* 11 */}
        <section id="reduced" className={`${wrap} scroll-mt-44 py-14`}>
          <Intro
            n={11}
            title="Respecting reduced motion"
            what="People who get dizzy or distracted can turn motion down on their phone or computer, and the site follows that setting. Turn on calm mode to see this page without the extra movement."
            use="The whole site. Already on."
          />
          <label className="mt-5 flex w-fit items-center gap-3 rounded-full border bg-white px-5 py-3 font-semibold">
            <Switch checked={calm} onCheckedChange={setCalm} /> Calm mode {reduce ? "(your device already asks for less motion)" : ""}
          </label>
        </section>
      </main>
    </MotionConfig>
  )
}
