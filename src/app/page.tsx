import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PhotoWheel } from "@/components/site/photo-wheel"
import { ReceptionistChat } from "@/components/site/receptionist"
import { MasjidVideo } from "@/components/site/masjid-video"
import { PrayerColumn } from "@/components/site/prayer-column"
import { DesignProvider } from "@/components/site/design-context"
import { ReviewBar } from "@/components/site/review-bar"
import { EventsStrip } from "@/components/site/events-strip"
import { BlurFade } from "@/components/ui/blur-fade"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { WordRotate } from "@/components/ui/word-rotate"

export default function Home() {
  return (
    <DesignProvider>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        {/* Wheel + welcome + assistant */}
        <section
          aria-labelledby="hero-title"
          className="mx-auto grid max-w-[1800px] grid-cols-1 gap-[clamp(20px,3vw,40px)] px-[clamp(16px,3.2vw,56px)] pt-2 pb-[clamp(28px,4vw,48px)] [grid-template-areas:'intro'_'wheel'_'assist'] min-[1000px]:grid-cols-[minmax(0,1.2fr)_minmax(360px,.8fr)] min-[1000px]:grid-rows-[auto_1fr] min-[1000px]:items-start min-[1000px]:[grid-template-areas:'wheel_intro'_'wheel_assist']"
        >
          <BlurFade delay={0.05} className="[grid-area:intro] min-[1000px]:pt-6">
            <p className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-[0.88rem] font-semibold">
              <span aria-hidden className="size-2 rounded-full bg-primary shadow-[0_0_0_4px_rgba(11,107,88,.18)]" />
              <AnimatedShinyText className="mx-0 max-w-none text-muted-foreground">Assalamu alaikum, welcome</AnimatedShinyText>
            </p>
            <h1 id="hero-title" className="my-[0.3em] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
              <span className="sr-only">Everything at the masjid, in one place: prayer, learning, community and giving.</span>
              <span aria-hidden>
                Everything at the masjid,
                <br />
                in one place:{" "}
                <WordRotate words={["prayer.", "learning.", "community.", "giving."]} className="text-primary" />
              </span>
            </h1>
            <p className="max-w-[44ch] text-[1.05rem] text-pretty text-muted-foreground">
              Turn the dial to go straight to a section. Or ask our receptionist below: it answers questions and can connect you to the right person.
            </p>
          </BlurFade>

          <div className="flex min-w-0 justify-center [grid-area:wheel]">
            <PhotoWheel />
          </div>

          <BlurFade delay={0.25} className="[grid-area:assist] min-[1000px]:h-full min-[1000px]:max-h-[560px]">
            <ReceptionistChat className="h-full" />
          </BlurFade>
        </section>

        {/* Video + today's prayers + Jumuʼah */}
        <section
          id="prayer-times"
          aria-label="Prayer times and life at the masjid"
          className="mt-[clamp(8px,1vw,16px)] grid grid-cols-1 gap-[clamp(14px,1.4vw,24px)] px-3 min-[760px]:px-[clamp(10px,1.4vw,24px)] min-[1280px]:grid-cols-[minmax(0,1fr)_clamp(380px,27vw,460px)]"
        >
          <BlurFade inView className="min-w-0">
            <MasjidVideo className="h-full" />
          </BlurFade>
          <BlurFade
            inView
            delay={0.1}
            className="flex flex-col gap-3.5 min-[760px]:max-[1279px]:grid min-[760px]:max-[1279px]:grid-cols-2 min-[760px]:max-[1279px]:grid-rows-[auto_1fr] min-[760px]:max-[1279px]:[grid-template-areas:'t_j'_'t_a']"
          >
            <PrayerColumn />
          </BlurFade>
        </section>
        <EventsStrip />
      </main>
      <SiteFooter reviewSpace />
      <ReviewBar />
    </DesignProvider>
  )
}
