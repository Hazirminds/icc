"use client"

import { Headset } from "lucide-react"

import { cn } from "@/lib/utils"
import { useReceptionist } from "./receptionist"

/** Opens the receptionist on "Talk to a person", optionally for one topic (e.g. "hall"). */
export function ConnectButton({ route, className, children }: { route?: string; className?: string; children?: React.ReactNode }) {
  const { connect } = useReceptionist()
  return (
    <button type="button" onClick={() => connect(route)} className={cn("inline-flex items-center gap-2", className)}>
      <Headset aria-hidden className="size-5" />
      {children ?? "Talk to a person"}
    </button>
  )
}
