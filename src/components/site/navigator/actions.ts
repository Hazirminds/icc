"use client"

// Everything the AI navigator can do on the page. Ported from the earlier ICC voice-guide project
// (voice/actions.ts) and rewritten for this Next.js site: real routes, real sections and real data.
// Each action reports back what is really on screen (on_screen), so the AI never claims something it didn't do.

import { NAVIGATOR_PAGES } from "@/lib/navigator-pages"
import { app, imam, jummah, liveUrl, prayerDate, prayers, scheduleUrl, site, sunrise } from "@/lib/site-data"
import { about, donate } from "@/lib/about-data"
import { manor, manorContacts } from "@/lib/manor-data"
import { fullTime, iqra, sunday } from "@/lib/iqra-data"
import { youth } from "@/lib/youth-data"
import { people } from "@/lib/contact-data"
import { format12h } from "@/lib/prayer-time"

export type Bridge = { push: (href: string) => void; path: () => string }
declare global {
  interface Window {
    iccNav?: Bridge
  }
}

type Result = Record<string, unknown>
const clean = (s: unknown) => String(s ?? "").replace(/\s+/g, " ").trim()
const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms))
const main = () => document.querySelector("main") as HTMLElement | null
const HEAD = 96

/* ───── spotlight ───── */
let ring: HTMLDivElement | null = null
let target: HTMLElement | null = null
function follow() {
  if (!target || !ring) return
  if (!target.isConnected) return unlight()
  const r = target.getBoundingClientRect()
  const p = 8
  Object.assign(ring.style, { left: `${r.left - p}px`, top: `${r.top - p}px`, width: `${r.width + p * 2}px`, height: `${r.height + p * 2}px` })
  requestAnimationFrame(follow)
}
export function unlight() {
  target = null
  if (ring) ring.hidden = true
}
function spotlight(n: HTMLElement) {
  if (!ring) {
    ring = document.createElement("div")
    ring.setAttribute("aria-hidden", "true")
    Object.assign(ring.style, {
      position: "fixed",
      zIndex: "80",
      pointerEvents: "none",
      borderRadius: "22px",
      boxShadow: "0 0 0 4px var(--primary), 0 0 0 9999px rgba(6,32,26,.28)",
      transition: "opacity .3s",
    })
    document.body.appendChild(ring)
  }
  target = n
  ring.hidden = false
  follow()
  window.setTimeout(() => target === n && unlight(), 9000)
}
function reveal(n: HTMLElement) {
  const r = n.getBoundingClientRect()
  const y = r.top + scrollY - HEAD - Math.max(0, (innerHeight - HEAD - r.height) / 2)
  window.scrollTo({ top: Math.max(0, y), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}

/* ───── reading the screen ───── */
function visible(n: Element) {
  const r = n.getBoundingClientRect()
  if (r.width < 6 || r.height < 6 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false
  const c = getComputedStyle(n)
  return c.visibility !== "hidden" && c.display !== "none"
}
function sections() {
  const m = main()
  if (!m) return []
  return Array.from(m.querySelectorAll<HTMLElement>("h2"))
    .map((h) => {
      const box = (h.closest("section[id]") as HTMLElement | null) ?? h
      return { id: box.id || h.id || "", title: clean(h.textContent).slice(0, 70), node: box, y: box.getBoundingClientRect().top + scrollY }
    })
    .filter((s) => s.title)
}
let controls: Record<string, HTMLElement> = {}
const labelOf = (n: Element) => clean(n.getAttribute("aria-label") || (n as HTMLElement).innerText || n.textContent).slice(0, 60)
function listControls() {
  controls = {}
  const out: { id: string; label: string }[] = []
  const scope = document.querySelector<HTMLElement>("[role=dialog]") ?? document.body
  for (const n of Array.from(scope.querySelectorAll<HTMLElement>("a[href], button, [role=tab]"))) {
    if (!visible(n) || n.closest("[data-navigator-ui]")) continue
    const label = labelOf(n)
    if (!label) continue
    const id = `c${out.length + 1}`
    controls[id] = n
    out.push({ id, label })
    if (out.length >= 40) break
  }
  return out
}
export function look(): Result {
  const path = location.pathname
  const page = NAVIGATOR_PAGES.find((p) => p.href === path)
  const list = sections()
  const mid = scrollY + innerHeight * 0.4
  let current = ""
  for (const s of list) if (s.y <= mid) current = s.title
  return {
    page: page?.label ?? clean(document.title),
    path,
    heading: clean(document.querySelector("h1")?.textContent).slice(0, 90),
    current_section: current || "top",
    sections_in_order: list.map((s) => ({ id: s.id || s.title, title: s.title })),
    pie_menu_showing: !!document.querySelector("#main-menu a"),
    clickable: listControls(),
  }
}
const done = (extra: Result = {}) => ({ ok: true, ...extra, on_screen: look() })

/* ───── facts ───── */
export function info(): Result {
  return {
    today: new Date().toDateString(),
    masjid: { name: site.name, also_called: "Cary Masjid", address: site.address, phone: site.phone },
    prayer_times: {
      date: prayerDate,
      sunrise: format12h(sunrise),
      prayers: prayers.map((p) => ({ name: p.name, adhan: format12h(p.adhan), iqamah: format12h(p.iqamah) })),
      monthly_schedule_pdf: scheduleUrl,
    },
    jumuah: jummah.map((j) => ({ shift: j.shift, lecture: format12h(j.lecture), khutbah: format12h(j.prayer), khateeb: j.speaker, topic: j.topic })),
    live_stream: liveUrl,
    weekly_programs: about.programs.map((p) => ({ name: p.title, when: p.when })),
    imam: { name: imam.name, background: imam.bio[0] },
    banquet_hall: { name: "Le Crystal Manor", capacity: manor.capacity, kitchen: "commercial kitchen", coordinators: manorContacts.map((c) => `${c.name} ${c.phone}`) },
    iqra_academy: {
      email: iqra.email,
      sunday_school: { ages: "5 and up", times: sunday.classTimes, year: `${sunday.firstDay} to ${sunday.lastDay}`, tuition_from: `$${sunday.fees[0].tuition} a year` },
      full_time_school: { grades: fullTime.grades, financial_aid: fullTime.financialAid },
    },
    youth: { ages: youth.ages, email: youth.email, instagram: youth.instagram.handle },
    donate: { online_by_category: donate.byCategory, zelle: donate.zelle, venmo: donate.venmoHandle, paypal: donate.paypalMe },
    contacts: people.map((p) => ({ role: p.role, name: p.name, phone: p.phone, email: p.email })),
    mobile_app: { name: app.name, ios: app.ios, android: app.android },
    pages: NAVIGATOR_PAGES.map((p) => ({ id: p.id, label: p.label })),
  }
}

/* ───── actions ───── */
async function go(href: string) {
  const nav = window.iccNav
  if (location.pathname !== href) {
    if (nav) nav.push(href)
    else location.assign(href)
    for (let i = 0; i < 40 && location.pathname !== href; i++) await wait(100)
    await wait(500)
  }
}
function findText(text: string): HTMLElement | null {
  const m = main()
  if (!m || !text) return null
  const want = text.toLowerCase()
  const walker = document.createTreeWalker(m, NodeFilter.SHOW_TEXT)
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (n.textContent && n.textContent.toLowerCase().includes(want)) {
      const el = n.parentElement?.closest<HTMLElement>("li, tr, article, section > div, p, h2, h3, a, button") ?? n.parentElement
      if (el && el.getBoundingClientRect().height > 0) return el
    }
  }
  return null
}

export async function act(name: string, args: Record<string, string> = {}): Promise<Result> {
  try {
    switch (name) {
      case "get_info":
        return { ok: true, facts: info(), on_screen: look() }
      case "look_at_screen":
        return { ok: true, on_screen: look() }
      case "open_page": {
        const page = NAVIGATOR_PAGES.find((p) => p.id === args.page)
        if (!page) return { error: `no page called ${args.page}`, on_screen: look() }
        await go(page.href)
        return done({ opened: page.label })
      }
      case "go_to_section": {
        const want = clean(args.section).toLowerCase()
        const s = sections().find((x) => x.id.toLowerCase() === want || x.title.toLowerCase() === want) ?? sections().find((x) => x.title.toLowerCase().includes(want))
        if (!s) return { error: `no section like "${args.section}" on this page`, on_screen: look() }
        reveal(s.node)
        spotlight(s.node)
        await wait(700)
        return done({ section: s.title })
      }
      case "scroll_page": {
        const d = args.direction
        const top = d === "top" ? 0 : d === "bottom" ? document.documentElement.scrollHeight : scrollY + (d === "up" ? -0.7 : 0.7) * innerHeight
        window.scrollTo({ top, behavior: "smooth" })
        await wait(600)
        return done()
      }
      case "open_menu": {
        await go("/")
        for (let i = 0; i < 30 && !document.querySelector("#main-menu a"); i++) {
          const btn = Array.from(document.querySelectorAll<HTMLButtonElement>("button")).find((b) => /explore the masjid/i.test(b.textContent ?? ""))
          if (btn) {
            btn.click()
            break
          }
          await wait(150)
        }
        await wait(1300)
        const pie = document.querySelector<HTMLElement>("#main-menu")
        return pie ? done({ menu: "open" }) : { error: "the menu is still opening; try again in a moment", on_screen: look() }
      }
      case "show_prayer": {
        await go("/prayer-times")
        const row = Array.from(document.querySelectorAll<HTMLElement>("#prayer-times tbody tr")).find((tr) => tr.textContent?.toLowerCase().includes(args.prayer))
        if (!row) return { error: "could not find that prayer", on_screen: look() }
        reveal(row)
        spotlight(row)
        return done({ prayer: args.prayer })
      }
      case "show_jummah": {
        await go("/prayer-times")
        const card = document.querySelector<HTMLElement>("section[aria-labelledby=jumuah-title]")
        if (!card) return { error: "could not find the Jumuʼah card", on_screen: look() }
        reveal(card)
        spotlight(card)
        return done()
      }
      case "find_on_page": {
        const el = findText(clean(args.text))
        if (!el) return { error: `"${args.text}" is not on this page`, on_screen: look() }
        reveal(el)
        spotlight(el)
        await wait(600)
        return done({ found: clean(el.innerText).slice(0, 80) })
      }
      case "click": {
        let el = args.id ? controls[args.id] : undefined
        if (!el && args.label) {
          listControls()
          const want = args.label.toLowerCase()
          el = Object.values(controls).find((n) => labelOf(n).toLowerCase() === want) ?? Object.values(controls).find((n) => labelOf(n).toLowerCase().includes(want))
        }
        if (!el) return { error: "no such button or link on screen; call look_at_screen", on_screen: look() }
        const label = labelOf(el)
        el.click()
        await wait(900)
        return done({ clicked: label })
      }
      case "set_video": {
        const v = document.querySelector("video")
        if (!v) return { error: "there is no video on this page", on_screen: look() }
        if (args.state === "pause") v.pause()
        else await v.play().catch(() => {})
        return done({ video: v.paused ? "paused" : "playing" })
      }
      case "text_size": {
        const b = document.querySelector<HTMLButtonElement>('button[aria-label^="Text size"]')
        if (!b) return { error: "no text size control here", on_screen: look() }
        b.click()
        return done({ text_size: b.getAttribute("aria-label") })
      }
      case "connect_person": {
        window.dispatchEvent(new CustomEvent("icc:connect", { detail: args.topic === "any" ? undefined : args.topic }))
        await wait(400)
        return done({ showing: "people to call" })
      }
      case "close": {
        unlight()
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
        return done()
      }
      default:
        return { error: `unknown action ${name}`, on_screen: look() }
    }
  } catch (e) {
    return { error: (e as Error).message, on_screen: look() }
  }
}

/** Simple commands that work without the AI (keyword matching), used as the fallback. */
export async function keywordCommand(q: string): Promise<{ handled: boolean; text?: string }> {
  const s = q.toLowerCase()
  const page = NAVIGATOR_PAGES.find((p) => p.id !== "home" && (s.includes(p.label.toLowerCase().split(" (")[0]) || s.includes(p.id.replace(/-/g, " "))))
  if (/\b(open|go to|show|take me)\b/.test(s) && page) {
    await act("open_page", { page: page.id })
    return { handled: true, text: `Here is ${page.label}.` }
  }
  if (/\b(menu|explore)\b/.test(s)) {
    await act("open_menu")
    return { handled: true, text: "Here is the menu. Choose a topic." }
  }
  if (/\b(scroll down|down)\b/.test(s)) return (await act("scroll_page", { direction: "down" }), { handled: true, text: "Scrolling down." })
  if (/\b(scroll up|top)\b/.test(s)) return (await act("scroll_page", { direction: /top/.test(s) ? "top" : "up" }), { handled: true, text: "Done." })
  if (/\b(pause|stop) (the )?video\b/.test(s)) return (await act("set_video", { state: "pause" }), { handled: true, text: "Paused." })
  if (/\bplay (the )?video\b/.test(s)) return (await act("set_video", { state: "play" }), { handled: true, text: "Playing." })
  if (/\b(bigger|larger) text|text size\b/.test(s)) return (await act("text_size"), { handled: true, text: "Text size changed." })
  return { handled: false }
}
