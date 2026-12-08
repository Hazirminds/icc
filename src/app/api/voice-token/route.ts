// Hands the browser a short-lived, single-use Gemini Live token for the AI navigator.
// Ported from the earlier ICC voice-guide project (api/token.js). The real GEMINI_API_KEY never leaves
// the server: set it as an environment variable (Vercel: Settings > Environment Variables). The whole
// session setup (model, rules, tools) is locked into the token, so it cannot be reused for anything else.

import { NextResponse, type NextRequest } from "next/server"

import { NAVIGATOR_PAGES } from "@/lib/navigator-pages"

const MODEL = "models/gemini-4-live"

type Schema = { type: "STRING"; description: string; enum?: string[] }
const S = (description: string, values?: readonly string[]): Schema => (values ? { type: "STRING", description, enum: [...values] } : { type: "STRING", description })
const fn = (name: string, description: string, properties?: Record<string, unknown>, required?: string[]) => {
  const d: Record<string, unknown> = { name, description, behavior: "BLOCKING" }
  if (properties) d.parameters = { type: "OBJECT", properties, required: required ?? Object.keys(properties) }
  return d
}

const PAGE_IDS = NAVIGATOR_PAGES.map((p) => p.id)
const TOOLS = [
  fn("get_info", "Read the masjid facts on this website: prayer times, Jumuʼah shifts with khateebs and topics, weekly programs, the banquet hall, Iqra Academy, youth, ways to donate, contacts, address, phone, the list of pages and today's date."),
  fn("look_at_screen", "See what is on the visitor's screen now: the page, its headings and sections, and clickable buttons and links with ids."),
  fn("open_page", "Open one of the website's pages.", { page: S("page", PAGE_IDS) }),
  fn("go_to_section", "Scroll to a section of the current page. Use a section id or heading from look_at_screen.", { section: S("section id or heading text") }),
  fn("scroll_page", "Scroll a little, or to the very top or bottom.", { direction: S("direction", ["up", "down", "top", "bottom"]) }),
  fn("open_menu", "Show the 'Explore the masjid' pie menu on the home page (opens the home page if needed)."),
  fn("show_prayer", "Open prayer times and spotlight one daily prayer.", { prayer: S("prayer", ["fajr", "dhuhr", "asr", "maghrib", "isha"]) }),
  fn("show_jummah", "Open prayer times and spotlight the Friday Jumuʼah shifts."),
  fn("find_on_page", "Find something written on the current page (a program, name, address) and spotlight it.", { text: S("a few words as written on the page") }),
  fn("click", "Press a button or link. Give the id from the latest clickable list, or its visible label.", { id: S("id such as c3"), label: S("visible label") }, []),
  fn("set_video", "Play or pause the masjid video on the home page.", { state: S("state", ["play", "pause"]) }),
  fn("text_size", "Make the text on every page larger, or back to normal."),
  fn("connect_person", "Show the visitor the people they can call: the banquet hall coordinators or the masjid office.", { topic: S("topic", ["hall", "office", "any"]) }),
  fn("close", "Close any pop-up or menu and remove the spotlight."),
]

const RULES = [
  "You are the AI navigator of the Islamic Center of Cary (Cary Masjid) website in Cary, North Carolina. You operate the website with your tools while you talk, like a helpful person using it for the visitor.",
  "Every request about the website needs a tool call: do it first, then speak. Never say you did or are showing something unless a tool result confirms it.",
  "Each result has on_screen, which is the truth about what the visitor sees. Name pages and sections exactly as on_screen says. If it is not what was asked, or there is an error, say so honestly and try another tool.",
  "Before stating any fact, call get_info (once per conversation is enough) and use only what it returns. If it is not there, say you don't have it and offer connect_person. Never guess a time, name or price.",
  "Speak in one or two short sentences, in the visitor's language (English, Urdu, Hindi, Arabic and others are fine).",
  "Never give religious rulings or fatwas: suggest speaking to the Imam. Never take or promise a payment: open the Donate page and the visitor gives there themselves.",
  "To book the banquet hall, open the hall page; the visitor requests a date there or you can connect_person with topic hall.",
].join(" ")

const hits = new Map<string, number[]>() // best effort only: each server instance keeps its own count

export async function POST(req: NextRequest) {
  const headers = { "Cache-Control": "no-store" }
  let originHost = ""
  try {
    originHost = new URL(req.headers.get("origin") ?? "").host
  } catch {}
  if (originHost !== req.headers.get("host")) return NextResponse.json({ error: "origin" }, { status: 403, headers })

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local"
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60e3)
  if (recent.length >= 30) return NextResponse.json({ error: "busy" }, { status: 429, headers })
  hits.set(ip, [...recent, now])

  const key = process.env.GEMINI_API_KEY?.trim()
  if (!key) return NextResponse.json({ error: "no-key" }, { status: 503, headers })

  const setup = {
    model: MODEL,
    generationConfig: {
      responseModalities: ["AUDIO"],
      thinkingConfig: { thinkingLevel: "MINIMAL" },
      // A female voice. Other female options include "Aoede", "Leda" and "Zephyr".
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
    },
    systemInstruction: { parts: [{ text: RULES }] },
    tools: [{ functionDeclarations: TOOLS }],
    inputAudioTranscription: {},
    outputAudioTranscription: {},
  }

  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/auth_tokens", {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        uses: 1,
        expireTime: new Date(now + 10 * 60e3).toISOString(),
        newSessionExpireTime: new Date(now + 60e3).toISOString(),
        bidiGenerateContentSetup: setup,
      }),
    })
    const data = (await r.json().catch(() => ({}))) as { name?: string; error?: { message?: string } }
    if (!r.ok || !data.name) {
      console.error("voice token request failed", r.status, data.error?.message)
      return NextResponse.json({ error: "token", status: r.status }, { status: 502, headers })
    }
    return NextResponse.json({ token: data.name, setup }, { headers })
  } catch (e) {
    console.error("voice token request error", (e as Error).message)
    return NextResponse.json({ error: "network" }, { status: 502, headers })
  }
}
