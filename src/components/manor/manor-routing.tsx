"use client"

// How booking works: Magic UI Animated Beam shows a guest's question flowing through the AI
// receptionist to a date request or straight to a hall coordinator. Aceternity Background Beams behind.

import { forwardRef, useRef } from "react"
import { IconCalendarEvent, IconPhoneCall, IconSparkles, IconUser } from "@tabler/icons-react"

import { manorContacts } from "@/lib/manor-data"
import { AnimatedBeam } from "@/components/ui/animated-beam"
import { BackgroundBeams } from "@/components/ui/background-beams"
import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

const Node = forwardRef<HTMLDivElement, { className?: string; children: React.ReactNode; label: string; sub?: string }>(
  ({ className, children, label, sub }, ref) => (
    <div className="flex flex-col items-center gap-2 text-center">
      <div ref={ref} className={cn("z-10 grid size-14 place-items-center rounded-full border border-white/15 bg-[var(--m-plum-2)] shadow-[0_0_30px_-8px_rgba(198,161,91,.55)] md:size-[72px]", className)}>
        {children}
      </div>
      <span className="text-[0.92rem] font-semibold text-white">{label}</span>
      {sub && <span className="-mt-1.5 text-[0.78rem] text-white/55">{sub}</span>}
    </div>
  )
)
Node.displayName = "Node"

export function ManorRouting() {
  const box = useRef<HTMLDivElement>(null)
  const you = useRef<HTMLDivElement>(null)
  const ai = useRef<HTMLDivElement>(null)
  const a = useRef<HTMLDivElement>(null)
  const b = useRef<HTMLDivElement>(null)
  const req = useRef<HTMLDivElement>(null)
  const beam = { pathColor: "#ffffff", pathOpacity: 0.12, gradientStartColor: "#E9D4A3", gradientStopColor: "#F3DADD", duration: 4 }

  return (
    <section aria-labelledby="route-title" className="relative isolate overflow-hidden bg-[var(--m-plum)] py-[clamp(64px,8vw,120px)] text-white">
      <BackgroundBeams className="-z-10 opacity-60" />
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-[clamp(18px,4vw,64px)] lg:grid-cols-[1fr_1.2fr]">
        <BlurFade inView>
          <p className="text-[0.82rem] font-semibold tracking-[0.18em] text-[var(--m-gold)] uppercase">How booking works</p>
          <h2 id="route-title" className="font-display mt-2 text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-semibold">
            Ask once. We&rsquo;ll take it from there.
          </h2>
          <ol className="mt-7 flex flex-col gap-4 text-white/80">
            {[
              ["Ask the receptionist", "Questions about the hall are answered any time of day."],
              ["Request your date", "Send a date with your name and number in under a minute."],
              ["Talk to a coordinator", `Your call goes straight to ${manorContacts.map((c) => c.name).join(" or ")}.`],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="font-display grid size-9 shrink-0 place-items-center rounded-full border border-[var(--m-gold)]/50 text-[1.1rem] text-[var(--m-gold-soft)]">{i + 1}</span>
                <span>
                  <b className="block text-white">{t}</b>
                  {d}
                </span>
              </li>
            ))}
          </ol>
        </BlurFade>

        <div ref={box} aria-hidden className="relative flex h-[540px] w-full items-center justify-between rounded-[32px] border border-white/10 bg-white/[.03] px-5 backdrop-blur-sm md:h-[480px] md:px-12">
          <Node ref={you} label="You" sub="phone or website">
            <IconUser className="size-7 text-white" stroke={1.6} />
          </Node>
          <Node ref={ai} label="ICC Receptionist" sub="AI, always on" className="size-20 bg-[radial-gradient(120%_120%_at_25%_15%,#e3c88d_0%,#c6a15b_45%,#8a6a2f_100%)] md:size-24">
            <IconSparkles className="size-9 text-[var(--m-plum)]" stroke={1.7} />
          </Node>
          <div className="flex flex-col gap-4">
            <Node ref={a} label={manorContacts[0].name} sub="coordinator">
              <IconPhoneCall className="size-6 text-[var(--m-blush)]" stroke={1.6} />
            </Node>
            <Node ref={req} label="Date request" sub="sent to the team">
              <IconCalendarEvent className="size-6 text-[var(--m-gold-soft)]" stroke={1.6} />
            </Node>
            <Node ref={b} label={manorContacts[1].name} sub="coordinator">
              <IconPhoneCall className="size-6 text-[var(--m-blush)]" stroke={1.6} />
            </Node>
          </div>
          <AnimatedBeam containerRef={box} fromRef={you} toRef={ai} {...beam} />
          <AnimatedBeam containerRef={box} fromRef={ai} toRef={a} curvature={-40} {...beam} delay={0.4} />
          <AnimatedBeam containerRef={box} fromRef={ai} toRef={req} {...beam} delay={0.8} />
          <AnimatedBeam containerRef={box} fromRef={ai} toRef={b} curvature={40} {...beam} delay={1.2} />
        </div>
      </div>
    </section>
  )
}
