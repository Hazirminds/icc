// What the ICC Receptionist knows. Prototype: answers come only from facts already on this site.
// The live version will use the voice/AI agent (Gemini Live) with the same rules:
// site facts only, never guess a time or price, no religious rulings (refer to the Imam), never take payments.

import { jummah, prayers, site } from "./site-data"
import { events } from "./events-data"
import { manor, manorContacts } from "./manor-data"
import { format12h } from "./prayer-time"

export type Action =
  | { kind: "link"; label: string; href: string }
  | { kind: "call"; label: string; tel: string; who: string }
  | { kind: "route" } // open the "talk to a person" options

export type Reply = { text: string; actions?: Action[] }

export const SUGGESTIONS = [
  "When is Jumuʼah?",
  "Book the banquet hall",
  "What's on this week?",
  "How do I pay zakat?",
  "Sunday school",
  "Talk to a person",
]

/** People a call can be routed to. Reservations go to the hall coordinators. */
export const ROUTES = [
  {
    id: "hall",
    topic: "Banquet hall reservations",
    detail: "Le Crystal Manor dates, capacity and bookings",
    people: manorContacts.map((c) => ({ name: c.name, phone: c.phone, tel: c.tel })),
  },
  {
    id: "office",
    topic: "Masjid office",
    detail: "Everything else: programs, Iqra, donations, visits",
    people: [{ name: "ICC office", phone: site.phone, tel: site.phoneHref.replace("tel:", "") }],
  },
]

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

export function answer(q: string, now = new Date()): Reply {
  const s = q.toLowerCase()
  const today = iso(now)
  const hallCalls: Action[] = manorContacts.map((c) => ({ kind: "call", label: `Call ${c.name}`, tel: c.tel, who: c.name }))

  if (/talk|person|human|speak|someone|call|phone|connect/.test(s) && !/banquet|hall|manor/.test(s))
    return { text: "Of course. Who would you like to talk to? I'll connect you to the right person.", actions: [{ kind: "route" }] }

  if (/app|mobile|iphone|android|download/.test(s))
    return {
      text: "The Cary Masjid app has prayer, iqama and Jumuʼah timings, masjid updates and events, and secure donations. It is on the App Store and Google Play.",
      actions: [{ kind: "link", label: "Get the app", href: "/prayer-times#app" }],
    }

  if (/volunteer|help out|serve the masjid|get involved/.test(s))
    return {
      text: "JazakAllah khair for offering! You can sign up for fundraising, Ramadan and Taraweeh, the youth committee, IT and audio/video, parking on big days, maintenance, Sunday school teaching, events or general help. It takes a minute.",
      actions: [{ kind: "link", label: "Sign up to volunteer", href: "/volunteer" }],
    }

  if (/newsletter|mailing list|email list|subscribe|updates by email/.test(s))
    return {
      text: "You can join the masjid mailing list with just your email address. The signup is at the bottom of every page.",
      actions: [{ kind: "link", label: "Join the mailing list", href: "#newsletter" }],
    }

  if (/imam|ameer|finance|receipt|contact|email|office/.test(s) && !/banquet|hall|manor/.test(s))
    return {
      text: "The Contact page lists the Ameer, the Imam, Finance and Operations with their phone numbers and emails, and has a form that sends your message to the right person.",
      actions: [{ kind: "link", label: "Contact us", href: "/contact" }, { kind: "route" }],
    }

  if (/revert|convert|new muslim|shahada|interfaith|tour|visit the masjid|not muslim|non-muslim|non muslim|neighbor/.test(s))
    return {
      text: /revert|convert|new muslim|shahada/.test(s)
        ? "The Revert Program meets on the last Wednesday of each month at the masjid: a short lecture, a conversation and a meal together. Registration is encouraged but not required."
        : "Everyone is welcome. Tours run on Saturdays between 2 and 4 pm (2 pm is best), take about 30 minutes and end with tea and coffee. Please bring an ID for security.",
      actions: [
        { kind: "link", label: /revert|convert|new muslim|shahada/.test(s) ? "Revert Program" : "Schedule a visit", href: /revert|convert|new muslim|shahada/.test(s) ? "/revert-and-interfaith" : "/revert-and-interfaith#visit" },
      ],
    }

  if (/banquet|hall|manor|wedding|walima|nikah|aqiqah|reserve|reservation|book|rent|venue/.test(s))
    return {
      text: `Le Crystal Manor is our banquet hall. It seats up to ${manor.capacity} guests and has a commercial kitchen. You can request a date in under a minute, or talk to a reservation coordinator now.`,
      actions: [{ kind: "link", label: "Request a date", href: "/lecrystalmanor#reserve" }, ...hallCalls],
    }

  if (/capacity|how many|guests|seat/.test(s))
    return { text: `Le Crystal Manor seats up to ${manor.capacity} guests.`, actions: [{ kind: "link", label: "See the hall", href: "/lecrystalmanor" }] }

  if (/kitchen|cater|food/.test(s))
    return { text: "The hall has a commercial kitchen. A coordinator can explain how it can be used for your event.", actions: hallCalls }

  if (/jum|friday|khutbah/.test(s))
    return {
      text: `Jumuʼah is every Friday in three shifts: ${jummah.map((j) => `${format12h(j.prayer)} (lecture ${format12h(j.lecture)})`).join(", ")}.`,
      actions: [{ kind: "link", label: "Prayer times", href: "/prayer-times" }],
    }

  const prayer = prayers.find((p) => s.includes(p.key) || s.includes(p.name.toLowerCase()))
  if (prayer || /prayer|salah|salat|iqamah|adhan|namaz/.test(s)) {
    if (prayer)
      return {
        text: `Today's ${prayer.name}: adhan ${format12h(prayer.adhan)}, iqamah ${format12h(prayer.iqamah)}.`,
        actions: [{ kind: "link", label: "Full timetable", href: "/prayer-times" }],
      }
    return {
      text: `Today's iqamah times: ${prayers.map((p) => `${p.name} ${format12h(p.iqamah)}`).join(", ")}.`,
      actions: [{ kind: "link", label: "Full timetable", href: "/prayer-times" }],
    }
  }

  if (/this week|event|happening|program|what's on|whats on|upcoming|lecture|halaqa/.test(s)) {
    const current = events.filter((e) => e.start > today || (e.end && e.end >= today))
    const latest = events.filter((e) => !current.includes(e)).slice(0, 3)
    const list = [...current, ...latest].slice(0, 4)
    return {
      text: `${current.length ? `Running now: ${current.map((e) => e.title).join(", ")}. ` : ""}Recent events: ${latest.map((e) => e.title).join("; ")}.`,
      actions: [{ kind: "link", label: "All events", href: "/events" }, ...(list[0] ? [{ kind: "link" as const, label: list[0].title, href: list[0].url }] : [])],
    }
  }

  // Search events by keyword (speakers, programs)
  const words = s.split(/\W+/).filter((w) => w.length > 3)
  const hit = events.find((e) => words.some((w) => e.title.toLowerCase().includes(w)))
  if (hit)
    return {
      text: `I found "${hit.title}" (${hit.when}). ${hit.excerpt ? hit.excerpt.slice(0, 160) + (hit.excerpt.length > 160 ? "…" : "") : ""}`,
      actions: [{ kind: "link", label: "Event details", href: hit.url }, { kind: "link", label: "All events", href: "/events" }],
    }

  if (/zakat|donat|sadaq|give|giving|pay/.test(s))
    return {
      text: "You can give zakat or sadaqah online by category, or by Zelle to donations@carymasjid.org, Venmo or PayPal. All the options are on the Donate page. Payments are made only by you, on the masjid's secure giving page. I can't take payments.",
      actions: [{ kind: "link", label: "Ways to give", href: "/donate" }],
    }

  if (/sunday|school|iqra|register|enrol|class|tuition|hifz/.test(s))
    return {
      text: /full|k-8|k–8|weekday|hifz|khan/.test(s)
        ? "Iqra Academy also runs a full-time K–8 Islamic school: core subjects, Islamic studies, Hifz and Arabic, with financial aid available."
        : "Iqra Sunday School meets every Sunday from 10:00 am to 1:45 pm, September 13, 2026 to June 6, 2027, for children 5 and up. Tuition starts at $440 a year including books, and scholarships are available.",
      actions: [
        { kind: "link", label: "Sunday school", href: "/iqra-academy/sunday-school" },
        { kind: "link", label: "Full-time school", href: "/iqra-academy/full-time-school" },
      ],
    }

  if (/where|address|direction|park|location|get to|get there|map/.test(s))
    return {
      text: `The masjid is at ${site.address}. The office phone is ${site.phone}.`,
      actions: [{ kind: "link", label: "Get directions", href: site.mapHref }],
    }

  if (/fatwa|ruling|halal|haram|permissible|allowed/.test(s))
    return {
      text: "I can't give religious rulings. Please ask the Imam. I can connect you to the masjid office to arrange that.",
      actions: [{ kind: "route" }],
    }

  if (/youth|teen|sport/.test(s))
    return {
      text: "ICC Youth runs socials, halaqahs and sports for ages 13 and up. See their past and current events.",
      actions: [{ kind: "link", label: "ICC Youth", href: "/youth" }, { kind: "link", label: "Youth events", href: "/events?category=youth" }],
    }

  return {
    text: "I don't have that answer yet. I can connect you with someone who does.",
    actions: [{ kind: "route" }, { kind: "link", label: "Browse events", href: "/events" }],
  }
}
