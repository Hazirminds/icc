"use client"

// Adapted from Aceternity UI Pro block "faqs-with-dashed-lines".
// Restyled to the Calm theme tokens, with ICC content and accessible accordion semantics.

import React, { useId, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Plus } from "lucide-react"

import { jummah, site } from "@/lib/site-data"
import { cn } from "@/lib/utils"

type FAQItem = { question: string; answer: string }
type FAQGroup = { title: string; items: FAQItem[] }

const faqData: FAQGroup[] = [
  {
    title: "Visiting",
    items: [
      {
        question: "Where is the masjid?",
        answer: `The Islamic Center of Cary is at ${site.address}. You can call the office at ${site.phone}.`,
      },
      {
        question: "Can I visit if I'm not Muslim?",
        answer:
          "Everyone is welcome. If you would like a guided visit, please call the office first so someone can meet you. (Visit policy to be confirmed with the masjid.)",
      },
    ],
  },
  {
    title: "Prayer",
    items: [
      {
        question: "What is the difference between adhan and iqamah?",
        answer:
          "The adhan is the call to prayer that marks when a prayer's time begins. The iqamah is when the congregation stands together to pray, usually a little later. Plan to arrive before the iqamah time.",
      },
      {
        question: "When is Jummah?",
        answer: `Friday prayer is held in three shifts: ${jummah
          .map((j) => `${j.prayer} (lecture ${j.lecture})`)
          .join(", ")}.`,
      },
    ],
  },
  {
    title: "Learning and giving",
    items: [
      {
        question: "How do I enroll my child at Iqra Academy?",
        answer: "Enrollment details for the coming year will be posted in the Iqra Academy section. (To be confirmed with the school.)",
      },
      {
        question: "How can I donate?",
        answer:
          "Use the Donate button on this page, which will open the masjid's secure giving page. Donations are always made by you directly.",
      },
    ],
  },
]

export function Faqs() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const baseId = useId()

  return (
    <div className="flex flex-col gap-12">
      {faqData.map((group) => (
        <div key={group.title}>
          <h3 className="mb-5 font-sans text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {group.title}
          </h3>
          <div className="flex flex-col gap-3">
            {group.items.map((item, index) => {
              const id = `${group.title}-${index}`
              const isActive = activeId === id
              const panelId = `${baseId}-${group.title.replace(/\W/g, "")}-${index}`
              return (
                <div
                  key={id}
                  className={cn(
                    "relative rounded-xl transition-colors duration-300",
                    isActive ? "bg-card shadow-sm ring-1 ring-border" : "hover:bg-card/70"
                  )}
                >
                  {isActive && (
                    <div aria-hidden className="pointer-events-none absolute inset-0">
                      <GridLineHorizontal className="-top-[2px]" offset="100px" />
                      <GridLineHorizontal className="-bottom-[2px]" offset="100px" />
                      <GridLineVertical className="-left-[2px]" offset="100px" />
                      <GridLineVertical className="-right-[2px] left-auto" offset="100px" />
                    </div>
                  )}
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => setActiveId(isActive ? null : id)}
                      className="flex min-h-14 w-full items-center justify-between rounded-xl px-5 py-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
                    >
                      <span className="text-base font-medium md:text-lg">{item.question}</span>
                      <motion.span
                        aria-hidden
                        animate={{ rotate: isActive ? 45 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.2 }}
                        className="ml-4 shrink-0 text-primary"
                      >
                        <Plus className="size-5" />
                      </motion.span>
                    </button>
                  </h4>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.2, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[92%] px-5 pb-5 text-muted-foreground">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

const lineMask =
  "[mask:linear-gradient(to_left,white_90%,transparent),linear-gradient(to_right,white_90%,transparent),linear-gradient(black,black)] mask-exclude"

function GridLineHorizontal({ className, offset }: { className?: string; offset?: string }) {
  return (
    <div
      style={{ "--offset": offset ?? "200px", maskComposite: "exclude" } as React.CSSProperties}
      className={cn(
        "absolute left-[calc(var(--offset)/2*-1)] z-30 h-px w-[calc(100%+var(--offset))]",
        "bg-[linear-gradient(to_right,var(--ring),var(--ring)_50%,transparent_0,transparent)] bg-size-[5px_1px] opacity-50",
        lineMask,
        className
      )}
    />
  )
}

function GridLineVertical({ className, offset }: { className?: string; offset?: string }) {
  return (
    <div
      style={{ "--offset": offset ?? "150px", maskComposite: "exclude" } as React.CSSProperties}
      className={cn(
        "absolute top-[calc(var(--offset)/2*-1)] z-30 h-[calc(100%+var(--offset))] w-px",
        "bg-[linear-gradient(to_bottom,var(--ring),var(--ring)_50%,transparent_0,transparent)] bg-size-[1px_5px] opacity-50",
        "[mask:linear-gradient(to_top,white_90%,transparent),linear-gradient(to_bottom,white_90%,transparent),linear-gradient(black,black)] mask-exclude",
        className
      )}
    />
  )
}
