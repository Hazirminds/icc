"use client"

// Gallery adapted from Aceternity UI "Layout Grid": click a photo and it grows from its place
// into a large view with a caption. ICC changes: buttons and Escape for keyboard users, next/image,
// plus the video tour in a shadcn Dialog.

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { Expand, Play, X } from "lucide-react"

import { manor, manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const SPANS = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "", ""]

export function ManorGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const [video, setVideo] = useState(false)

  useEffect(() => {
    if (selected === null) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selected])

  return (
    <>
      <div className="relative grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 lg:auto-rows-[230px]">
        {manorPhotos.map((p, i) => (
          <div key={p.src} className={cn("relative", SPANS[i], i === 0 && "col-span-2 row-span-2")}>
            <motion.button
              type="button"
              layoutId={`photo-${i}`}
              onClick={() => setSelected(i)}
              aria-label={`View larger: ${p.alt}`}
              className="group relative block size-full overflow-hidden rounded-[22px] bg-muted focus-visible:ring-3 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Image src={p.src} alt="" fill sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" />
              </span>
            </motion.button>
          </div>
        ))}
        <div className="col-span-2">
          <button type="button" onClick={() => setVideo(true)} className="group relative block size-full overflow-hidden rounded-[22px] focus-visible:ring-3 focus-visible:ring-primary focus-visible:outline-none">
            <Image src="/media/manor/hall-3.webp" alt="" fill sizes="50vw" className="object-cover brightness-[.55] transition-transform duration-500 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 flex items-center gap-4 p-6 text-left text-white">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-primary shadow-lg transition-transform group-hover:scale-110">
                <Play aria-hidden className="ml-0.5 size-6 fill-current" />
              </span>
              <span>
                <b className="block text-[1.15rem]">Watch the video tour</b>
                <span className="text-[0.9rem] opacity-85">See the hall set up for an event</span>
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Expanded photo (Layout Grid behaviour) */}
      <AnimatePresence>
        {selected !== null && (
          <div className="fixed inset-0 z-[90] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={manorPhotos[selected].alt}>
            <motion.button
              type="button"
              aria-label="Close photo"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />
            <motion.div layoutId={`photo-${selected}`} className="relative aspect-video w-full max-w-[1100px] overflow-hidden rounded-[24px] bg-black shadow-2xl">
              <Image src={manorPhotos[selected].src} alt={manorPhotos[selected].alt} fill sizes="96vw" className="object-cover" />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-16 text-white"
              >
                <p className="text-[0.8rem] font-bold tracking-[0.12em] uppercase opacity-80">Le Crystal Manor</p>
                <p className="text-[1.1rem] font-semibold">{manorPhotos[selected].alt}</p>
              </motion.div>
              <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close photo" className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur">
                <X className="size-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Dialog open={video} onOpenChange={setVideo}>
        <DialogContent className="max-w-[min(96vw,1000px)] overflow-hidden border-0 bg-black p-0 sm:max-w-[min(96vw,1000px)]">
          <DialogTitle className="sr-only">Video tour of Le Crystal Manor</DialogTitle>
          {video && (
            <video src={manor.video} controls autoPlay playsInline className="block max-h-[85vh] w-full bg-black">
              Your browser cannot play this video.
            </video>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
