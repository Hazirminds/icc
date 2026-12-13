"use client"

// Revert Program and Interfaith in one place: shadcn Tabs, with each program's own content,
// image and its past gatherings from the events list. Tabler icons.

import Image from "next/image"
import { IconArrowUpRight, IconCalendarRepeat, IconHeartHandshake, IconMail, IconMessages, IconSoup } from "@tabler/icons-react"

import { interfaith, revert } from "@/lib/outreach-data"
import { events } from "@/lib/events-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { dateLabel } from "@/components/site/event-card"

const revertEvents = events.filter((e) => /revert/i.test(e.title)).slice(0, 4)
const interfaithEvents = events.filter((e) => /interfaith|neighbor/i.test(e.title)).slice(0, 4)

function PastList({ title, list }: { title: string; list: typeof events }) {
  return (
    <div className="mt-8">
      <h3 className="text-[1.05rem] font-bold">{title}</h3>
      <ul className="mt-2 divide-y rounded-2xl border bg-card">
        {list.map((e) => (
          <li key={e.id}>
            <a href={e.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-muted/60">
              <span className="min-w-0">
                <span className="block truncate font-semibold">{e.title}</span>
                <span className="text-[0.85rem] text-muted-foreground">{dateLabel(e)}</span>
              </span>
              <IconArrowUpRight aria-hidden className="size-4 shrink-0 text-primary" />
              <span className="sr-only">(opens on carymasjid.org)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const tabTrigger = "h-11 flex-1 rounded-full px-5 text-[0.95rem] font-semibold text-[#3d4a47] hover:bg-muted hover:text-foreground data-active:bg-primary data-active:text-white data-active:shadow-[0_6px_16px_-8px_color-mix(in_srgb,var(--primary)_70%,transparent)] data-active:hover:bg-primary sm:flex-none"

export function OutreachTabs() {
  return (
    <Tabs defaultValue="revert">
      <TabsList className="h-auto w-full gap-1.5 rounded-full border bg-white/95 p-1.5 shadow-[0_8px_24px_-16px_rgba(16,24,40,.35)] backdrop-blur-md sm:w-fit">
        <TabsTrigger value="revert" className={tabTrigger}>
          Revert Program
        </TabsTrigger>
        <TabsTrigger value="interfaith" className={tabTrigger}>
          Interfaith
        </TabsTrigger>
      </TabsList>

      {/* Revert Program */}
      <TabsContent value="revert" className="mt-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">Learn and grow with your brothers and sisters</h2>
            <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-relaxed text-muted-foreground">{revert.welcome}</p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sand p-4">
              <IconCalendarRepeat aria-hidden className="mt-0.5 size-6 shrink-0 text-primary" stroke={1.6} />
              <p className="text-[1rem]">{revert.when}</p>
            </div>

            <h3 className="mt-7 text-[1.05rem] font-bold">Each gathering has three parts</h3>
            <ol className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {revert.format.map((step, i) => (
                <li key={step} className="flex items-center gap-3 rounded-2xl border bg-card p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-[0.95rem] font-bold text-white">{i + 1}</span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={revert.registerUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-white">
                Register for the next gathering <IconArrowUpRight aria-hidden className="size-5" />
              </a>
              <span className="text-[0.92rem] text-muted-foreground">{revert.registration}</span>
            </div>

            <PastList title="Recent gatherings" list={revertEvents} />
          </div>
          <figure className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[24px] border bg-card shadow-calm">
            <Image src={revert.image} alt={revert.imageAlt} width={1236} height={1600} sizes="(max-width: 1024px) 90vw, 460px" className="h-auto w-full" />
          </figure>
        </div>
      </TabsContent>

      {/* Interfaith */}
      <TabsContent value="interfaith" className="mt-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-start">
          <div>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">Building trust with our neighbors</h2>
            <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-relaxed text-muted-foreground">{interfaith.mission}</p>

            <blockquote className="mt-6 border-l-4 border-primary pl-5">
              <p className="text-[1.08rem] leading-relaxed italic">&ldquo;{interfaith.verse}&rdquo;</p>
              <footer className="mt-2 text-[0.88rem] text-muted-foreground">{interfaith.verseRef}</footer>
            </blockquote>

            <h3 className="mt-7 text-[1.05rem] font-bold">What we do together</h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {interfaith.activities.map((a, i) => {
                const Icon = [IconSoup, IconHeartHandshake, IconMessages][i]
                return (
                  <li key={a.title} className="rounded-2xl border bg-card p-4">
                    <Icon aria-hidden className="size-7 text-primary" stroke={1.5} />
                    <p className="mt-2 font-semibold">{a.title}</p>
                    <p className="text-[0.92rem] text-muted-foreground">{a.text}</p>
                  </li>
                )
              })}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#visit" className="inline-flex min-h-12 items-center rounded-xl bg-primary px-5 font-semibold text-white">
                Schedule a visit
              </a>
              <a href={`mailto:${interfaith.email}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl border bg-white px-5 font-semibold">
                <IconMail aria-hidden className="size-5 text-primary" stroke={1.7} /> Volunteer or partner with us
              </a>
            </div>

            <PastList title="Recent interfaith events" list={interfaithEvents} />
          </div>
          <figure className="overflow-hidden rounded-[24px] border bg-card shadow-calm">
            <Image src={interfaith.image} alt={interfaith.imageAlt} width={1400} height={1050} sizes="(max-width: 1024px) 100vw, 40vw" className="h-auto w-full" />
            <figcaption className="px-4 py-3 text-[0.88rem] text-muted-foreground">Neighbors and community members sharing a meal at the masjid.</figcaption>
          </figure>
        </div>
      </TabsContent>
    </Tabs>
  )
}
