// The typed chat's AI: Google's fast text model (Gemini Flash-Lite), which answers in about a second.
// The voice orb keeps using Gemini Live (see ../voice-token). The browser sends the conversation and
// the site's facts; the answer comes back as text plus any page actions for the browser to perform
// (open a page, show a prayer...). The GEMINI_API_KEY never leaves the server.

import { NextResponse, type NextRequest } from "next/server"

import { NAVIGATOR_PAGES } from "@/lib/navigator-pages"

const MODEL = "models/gemini-flash-lite-latest"

type Turn = { role: "user" | "model"; text: string }

const S = (description: string, values?: readonly string[]) => (values ? { type: "STRING", description, enum: [...values] } : { type: "STRING", description })
const TOOLS = [
  { name: "open_page", description: "Open one of the website's pages for the visitor.", parameters: { type: "OBJECT", properties: { page: S("page", NAVIGATOR_PAGES.map((p) => p.id)) }, required: ["page"] } },
  { name: "show_prayer", description: "Open prayer times and spotlight one daily prayer.", parameters: { type: "OBJECT", properties: { prayer: S("prayer", ["fajr", "dhuhr", "asr", "maghrib", "isha"]) }, required: ["prayer"] } },
  { name: "show_jummah", description: "Open prayer times and spotlight the Friday Jumuʼah shifts." },
  { name: "connect_person", description: "Show the visitor the people they can call: the banquet hall coordinators or the masjid office.", parameters: { type: "OBJECT", properties: { topic: S("topic", ["hall", "office", "any"]) }, required: ["topic"] } },
]

const RULES = [
  "You are the typed-chat assistant on the website of the Islamic Center of Cary (Cary Masjid) in Cary, North Carolina.",
  "Answer only from FACTS below. If something is not there, say you don't have it and suggest talking to a person. Never guess a time, name, price or date.",
  "Reply in one to three short, warm sentences of plain text (no markdown, no lists), in the visitor's language.",
  "When opening a page or spotlighting something helps, call a tool AND, in the same reply, write a short sentence saying what you opened.",
  "Never give religious rulings or fatwas: suggest speaking to the Imam. Never take or promise a payment: point to the Donate page.",
  "Write email addresses and phone numbers exactly as in FACTS.",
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
  if (recent.length >= 60) return NextResponse.json({ error: "busy" }, { status: 429, headers })
  hits.set(ip, [...recent, now])

  const key = process.env.GEMINI_API_KEY?.trim()
  if (!key) return NextResponse.json({ error: "no-key" }, { status: 503, headers })

  let body: { messages?: Turn[]; facts?: unknown; path?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400, headers })
  }
  const turns = (body.messages ?? [])
    .filter((t) => (t.role === "user" || t.role === "model") && typeof t.text === "string" && t.text.trim())
    .slice(-12)
    .map((t) => ({ role: t.role, parts: [{ text: t.text.slice(0, 1500) }] }))
  if (!turns.length || turns[turns.length - 1].role !== "user") return NextResponse.json({ error: "bad-request" }, { status: 400, headers })
  const facts = JSON.stringify(body.facts ?? {}).slice(0, 20000)

  type Part = { text?: string; functionCall?: { name: string; args?: Record<string, string> } }
  const ask = async (contents: unknown[]) => {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${RULES}\n\nThe visitor is on the page: ${String(body.path ?? "/").slice(0, 80)}\n\nFACTS:\n${facts}` }] },
        contents,
        tools: [{ functionDeclarations: TOOLS }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 400, thinkingConfig: { thinkingLevel: "MINIMAL" } },
      }),
    })
    const data = (await r.json().catch(() => ({}))) as { candidates?: { content?: { parts?: Part[] } }[]; error?: { message?: string } }
    if (!r.ok) throw new Error(`${r.status} ${data.error?.message ?? ""}`)
    return data.candidates?.[0]?.content?.parts ?? []
  }
  const textOf = (parts: Part[]) =>
    parts
      .map((p) => p.text ?? "")
      .join("")
      .trim()

  try {
    const parts = await ask(turns)
    let text = textOf(parts)
    const calls = parts.flatMap((p) => (p.functionCall ? [{ name: p.functionCall.name, args: p.functionCall.args ?? {} }] : []))
    // The model sometimes only calls a tool. Tell it the action will be done and get the sentence
    // to show the visitor (one more quick round, still about a second in total).
    if (calls.length && !text) {
      const follow = await ask([
        ...turns,
        { role: "model", parts: parts.filter((p) => p.functionCall) },
        { role: "user", parts: calls.map((c) => ({ functionResponse: { name: c.name, response: { result: "done: it is now showing on the visitor's screen" } } })) },
      ])
      text = textOf(follow)
    }
    return NextResponse.json({ text, calls }, { headers })
  } catch (e) {
    console.error("chat request failed", (e as Error).message)
    return NextResponse.json({ error: "network" }, { status: 502, headers })
  }
}
