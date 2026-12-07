"use client"

// Voice for the receptionist, using the browser's built-in Web Speech API:
// speech recognition to ask out loud, and speech synthesis to read answers aloud.
// Nothing is recorded or sent anywhere by this prototype; browsers that lack recognition fall back to typing.

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"

type Recognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
}
type RecognitionCtor = new () => Recognition

const getCtor = (): RecognitionCtor | null => {
  if (typeof window === "undefined") return null
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}
const noop = () => () => {}

export function useSpeech() {
  const canListen = useSyncExternalStore(noop, () => !!getCtor(), () => false)
  const canSpeak = useSyncExternalStore(noop, () => typeof window !== "undefined" && "speechSynthesis" in window, () => false)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<Recognition | null>(null)

  const listen = useCallback((onText: (t: string) => void) => {
    const Ctor = getCtor()
    if (!Ctor) return
    window.speechSynthesis?.cancel()
    const r = new Ctor()
    r.lang = "en-US"
    r.interimResults = false
    r.maxAlternatives = 1
    r.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript?.trim()
      if (t) onText(t)
    }
    r.onerror = (e) => setError(e.error === "not-allowed" ? "Microphone access was blocked. Allow it in your browser, or type your question." : "I didn't catch that. Please try again.")
    r.onend = () => setListening(false)
    rec.current = r
    setError(null)
    setListening(true)
    r.start()
  }, [])

  const stop = useCallback(() => rec.current?.stop(), [])

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = "en-US"
    u.rate = 1
    window.speechSynthesis.speak(u)
  }, [])

  const hush = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel()
  }, [])

  useEffect(() => () => rec.current?.stop(), [])

  return { canListen, canSpeak, listening, error, listen, stop, speak, hush }
}
