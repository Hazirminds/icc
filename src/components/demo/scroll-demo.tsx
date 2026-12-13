"use client"

// Ten modern scrolling styles on one page, each with real ICC content, so the board can feel them.
// Built from Magic UI (Scroll Progress, Text Reveal), Aceternity (Sticky Scroll Reveal, Container
// Scroll, Parallax Scroll), shadcn (Carousel, Button) and Motion; Lenis gives the smooth page glide.
// Everything that moves on its own respects "reduce motion".

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "motion/react"
import { IconArrowDown, IconCalendarEvent, IconMapPin, IconUsersGroup, IconBook2 } from "@tabler/icons-react"

import { ScrollProgress } from "@/components/ui/scroll-progress"
import { TextReveal } from "@/components/ui/text-reveal"
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import { ParallaxScroll } from "@/components/ui/parallax-scroll"
import { Button } from "@/components/ui/button"
import { SectionNav } from "@/components/site/section-nav"
import { Flyers } from "@/components/site/flyers"
import { PageGlow } from "@/components/site/page-glow"
import { prayers, sunrise } from "@/lib/site-data"
import { format12h } from "@/lib/prayer-time"
import { events } from "@/lib/events-data"

const wrap = "mx-auto max-w-[1500px] px-[clamp(16px,3.2vw,56px)]"

const SECTIONS = [
  { id: "momentum", label: "1 Momentum row" },
  { id: "smooth", label: "2 Smooth glide" },
  { id: "linked", label: "3 Scroll-linked" },
  { id: "story", label: "4 Sticky story" },
  { id: "menu", label: "5 Section menu" },
  { id: "sideways", label: "6 Sideways" },
  { id: "parallax", label: "7 Parallax" },
  { id: "progress", label: "8 Progress bar" },
  { id: "snap", label: "9 Snap" },
  { id: "more", label: "10 Load more" },
]

const PHOTOS = [
  "/media/about/musalla.webp",
  "/media/photo-m-prayer.webp",
  "/media/photo-m-programs.webp",
  "/media/youth/group.webp",
  "/media/manor/hall-1.webp",
  "/media/iqra/sunday-photo.webp",
  "/media/youth/cookout-2.webp",
  "/media/manor/hall-4.webp",
  "/media/iqra/hifz-photo.webp",
  "/media/youth/taco-3.webp",
  "/media/photo-m-contact.webp",
  "/media/manor/hall-3.webp",
]

/** A short header for each demo: the name, what it is, and where it helps. */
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

/* 2. Smooth glide: the site-wide Lenis glide (see site/smooth-scroll); the switch pauses it. */
function useSmoothScroll(on: boolean) {
  useEffect(() => {
    if (on) window.iccLenis?.start()
    else window.iccLenis?.stop()
    return () => window.iccLenis?.start()
  }, [on])
}

/* 6. Sideways: while you scroll down, a row of photos slides sideways (sticky + Motion). */
function Sideways() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-62%"])
  const pics = ["/media/manor/hall-2.webp", "/media/manor/hall-1.webp", "/media/manor/hall-4.webp", "/media/manor/hall-5.webp", "/media/manor/hall-3.webp", "/media/manor/hall-6.webp"]
  return (
    <div ref={ref} className="relative h-[260vh]">
      <div className="sticky top-[90px] flex h-[calc(100svh-110px)] items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-5 pl-[clamp(16px,3.2vw,56px)]">
          {pics.map((src, i) => (
            <div key={src} className="relative h-[min(62svh,520px)] w-[min(78vw,640px)] shrink-0 overflow-hidden rounded-[28px] shadow-[0_30px_60px_-34px_rgba(16,24,40,.5)]">
              <Image src={src} alt="" fill sizes="640px" className="object-cover" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[0.9rem] font-semibold">Le Crystal Manor, {i + 1} of {pics.length}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export function ScrollDemo() {
  const [smooth, setSmooth] = useState(true)
  const [shown, setShown] = useState(6)
  const [auto, setAuto] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  useSmoothScroll(smooth)

  // 10. Load more: a button, or (switched on) loads the next batch when you reach the end.
  useEffect(() => {
    if (!auto || !sentinel.current) return
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setShown((n) => Math.min(n + 6, events.length))
    })
    io.observe(sentinel.current)
    return () => io.disconnect()
  }, [auto])

  const story = [
    { title: "Find us", description: "The Islamic Center of Cary is at 1155 W Chatham St, Cary, North Carolina. Parking is on site.", icon: IconMapPin, img: "/media/photo-m-contact.webp" },
    { title: "Join a prayer", description: "Five daily prayers in the main musalla, and three Jumuʼah shifts every Friday.", icon: IconBook2, img: "/media/about/musalla.webp" },
    { title: "Take a tour", description: "Tours run on Saturdays between 2 and 4 pm. A member of the community or the Imam can be your guide.", icon: IconUsersGroup, img: "/media/outreach/interfaith.webp" },
    { title: "Come to a program", description: "Weekly halaqahs, Iqra Sunday School, youth nights and more. See Events for this week.", icon: IconCalendarEvent, img: "/media/photo-m-programs.webp" },
  ]

  return (
    <main id="main" className="relative isolate overflow-x-clip">
      <PageGlow />
      {/* 8. Progress bar: fills as you read down the page (Magic UI Scroll Progress) */}
      <ScrollProgress className="top-[84px] z-[39] h-1 bg-none bg-[linear-gradient(90deg,var(--primary),var(--primary-2))]" />

      <section className={`${wrap} pt-6 pb-8 md:pt-10`}>
        <nav aria-label="Breadcrumb" className="mb-4 text-[0.88rem] text-muted-foreground">
          <Link href="/" className="hover:text-foreground hover:underline">
            Home
          </Link>
          <span aria-hidden className="px-1.5">/</span>
          <span aria-current="page">Scrolling styles</span>
        </nav>
        <h1 className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">Scrolling styles</h1>
        <p className="mt-3 max-w-[64ch] text-[1.1rem] text-muted-foreground">
          Ten ways modern sites use scrolling, each shown here with ICC content so the board can try them and choose. Scroll down, or jump with the menu.
        </p>
        <p className="mt-3 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-primary">
          <IconArrowDown aria-hidden className="size-5" /> Start scrolling
        </p>
      </section>

      {/* 5. Section menu: stays at the top and highlights where you are */}
      <div id="menu" className={`${wrap} sticky top-[92px] z-20 scroll-mt-44`}>
        <SectionNav sections={SECTIONS} />
      </div>

      {/* 1. Momentum row */}
      <section id="momentum" className={`${wrap} scroll-mt-44 pt-14`}>
        <Intro n={1} title="Momentum row" what="Cards you drag, swipe or flick sideways; they keep gliding and slow down naturally." use="Programs, events, photo albums." />
        <div className="mt-10">
          <Flyers />
        </div>
      </section>

      {/* 2. Smooth glide */}
      <section id="smooth" className={`${wrap} scroll-mt-44 py-14`}>
        <Intro n={2} title="Smooth page glide" what="The whole page eases to a stop when you scroll with a mouse wheel, instead of jumping in steps. Try it with the switch." use="Long pages with photos: it feels calmer and more premium." />
        <div className="mt-5 flex items-center gap-3">
          <Button onClick={() => setSmooth((s) => !s)} aria-pressed={smooth} className="h-11 rounded-full px-5">
            Smooth glide: {smooth ? "on" : "off"}
          </Button>
          <span className="text-[0.92rem] text-muted-foreground">Scroll a little with the mouse wheel to feel the difference.</span>
        </div>
      </section>

      {/* 3. Scroll-linked animation */}
      <section id="linked" className="scroll-mt-44">
        <div className={wrap}>
          <Intro n={3} title="Scroll-linked animation" what="Things change exactly as you scroll: here the words light up one by one, and below the screen tilts up to face you." use="A short mission statement, or a big reveal of a photo or video." />
        </div>
        <TextReveal className="h-[160vh]">A place of worship for Cary since 2004. Open to all Muslims, with a focus on Ihsaan: excellence in worship.</TextReveal>
        <ContainerScroll titleComponent={<p className="text-[clamp(1.4rem,3vw,2.4rem)] font-bold">The main musalla, rising into view</p>}>
          <Image src="/media/about/musalla.webp" alt="The main musalla of the Islamic Center of Cary" fill sizes="(max-width: 1024px) 100vw, 1024px" className="rounded-2xl object-cover" />
        </ContainerScroll>
      </section>

      {/* 4. Sticky story */}
      <section id="story" className={`${wrap} scroll-mt-44 py-14`}>
        <Intro n={4} title="Sticky story" what="Scroll the text on the left; the picture on the right stays in place and changes with each step." use="Your first visit, how to register for Iqra, how to book the hall." />
        <div className="mt-6">
          <StickyScroll
            content={story.map((s) => ({
              title: s.title,
              description: s.description,
              content: (
                <div className="relative size-full">
                  <Image src={s.img} alt="" fill sizes="384px" className="object-cover" />
                  <span className="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-white text-primary">
                    <s.icon aria-hidden className="size-5" />
                  </span>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 6. Sideways */}
      <section id="sideways" className="scroll-mt-44 pt-14">
        <div className={wrap}>
          <Intro n={6} title="Sideways inside the page" what="Keep scrolling down and the photos slide across instead, then the page carries on." use="A photo tour of the banquet hall or a youth event." />
        </div>
        <Sideways />
      </section>

      {/* 7. Parallax */}
      <section id="parallax" className={`${wrap} scroll-mt-44 py-14`}>
        <Intro n={7} title="Parallax" what="Scroll inside the box: the photo columns move at different speeds, which gives a feeling of depth." use="Photo galleries and backgrounds behind titles." />
        <div className="mt-6 overflow-hidden rounded-[28px] border bg-white/70">
          <ParallaxScroll images={PHOTOS} className="h-[34rem]" />
        </div>
      </section>

      {/* 8. Progress bar (live at the top of this page) */}
      <section id="progress" className={`${wrap} scroll-mt-44 py-6`}>
        <Intro n={8} title="Progress bar" what="The thin coloured bar under the menu at the very top fills up as you read down this page." use="Long reads such as the Sunday school rules or the governance pages." />
      </section>

      {/* 9. Snap */}
      <section id="snap" className={`${wrap} scroll-mt-44 py-14`}>
        <Intro n={9} title="Snap scrolling" what="Scroll inside the panel: each prayer fills the box and settles neatly into place, one at a time." use="Prayer times on phones, a step-by-step guide, or a story of the masjid." />
        <div className="mt-6 h-[420px] snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-[28px] border bg-white shadow-[0_24px_50px_-30px_rgba(16,24,40,.4)]" tabIndex={0} aria-label="Daily prayers, one per panel">
          {prayers.map((p, i) => (
            <div key={p.key} className="flex h-full snap-start flex-col items-center justify-center gap-2 p-8 text-center" style={{ background: i % 2 ? "var(--mint)" : "white" }}>
              <span lang="ar" className="font-arabic text-[2rem] text-primary">
                {p.arabic}
              </span>
              <span className="text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-[-0.03em]">{p.name}</span>
              <span className="text-[1.1rem] text-muted-foreground">
                Adhan {format12h(p.adhan)}, iqamah {format12h(p.iqamah)}
                {p.key === "fajr" ? `, sunrise ${format12h(sunrise)}` : ""}
              </span>
              <span className="mt-2 text-[0.85rem] text-muted-foreground">
                {i + 1} of {prayers.length}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Load more */}
      <section id="more" className={`${wrap} scroll-mt-44 pt-6 pb-20`}>
        <Intro n={10} title="Load more, or endless scroll" what="Show a few items first. Visitors press Load more, or switch on endless scroll and the next ones appear as they reach the end." use="The 160 past events, photo albums, news." />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => setAuto((a) => !a)} aria-pressed={auto} className="h-11 rounded-full px-5">
            Endless scroll: {auto ? "on" : "off"}
          </Button>
          <span className="text-[0.92rem] text-muted-foreground" aria-live="polite">
            Showing {shown} of {events.length} events
          </span>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, shown).map((e) => (
            <li key={e.id} className="flex gap-3 rounded-2xl border bg-white p-3">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">{e.image && <Image src={e.image} alt="" fill sizes="64px" className="object-cover" />}</span>
              <span className="min-w-0">
                <b className="line-clamp-2 leading-snug">{e.title}</b>
                <span className="text-[0.88rem] text-muted-foreground">{e.when}</span>
              </span>
            </li>
          ))}
        </ul>
        <div ref={sentinel} aria-hidden className="h-4" />
        {shown < events.length && !auto && (
          <div className="mt-6 flex justify-center">
            <Button onClick={() => setShown((n) => Math.min(n + 6, events.length))} className="h-12 rounded-full px-7">
              Load more events
            </Button>
          </div>
        )}
      </section>
    </main>
  )
}
