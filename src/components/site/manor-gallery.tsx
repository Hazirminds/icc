"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Expand, Play } from "lucide-react"

import { manor, manorPhotos } from "@/lib/manor-data"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

/** Bento gallery of the hall with a keyboard-friendly lightbox and the video tour. */
export function ManorGallery() {
  const [open, setOpen] = useState<number | null>(null)
  const [video, setVideo] = useState(false)
  const n = manorPhotos.length
  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n))

  const tile = "group relative block overflow-hidden rounded-[22px] bg-muted focus-visible:ring-3 focus-visible:ring-primary focus-visible:outline-none"

  return (
    <>
      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[220px]">
        {manorPhotos.map((p, i) => (
          <BlurFade
            key={p.src}
            inView
            delay={0.05 * i}
            className={cn(i === 0 && "col-span-2 row-span-2", i === 3 && "md:col-span-2")}
          >
            <button type="button" onClick={() => setOpen(i)} className={cn(tile, "size-full")} aria-label={`View larger: ${p.alt}`}>
              <Image
                src={p.src}
                alt=""
                fill
                sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span aria-hidden className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </BlurFade>
        ))}
        <BlurFade inView delay={0.3} className="col-span-2 md:col-span-2">
          <button type="button" onClick={() => setVideo(true)} className={cn(tile, "size-full")}>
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
        </BlurFade>
      </div>

      {/* Photo lightbox */}
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="max-w-[min(96vw,1200px)] gap-0 overflow-hidden border-0 bg-black p-0 sm:max-w-[min(96vw,1200px)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1)
            if (e.key === "ArrowLeft") go(-1)
          }}
        >
          {open !== null && (
            <>
              <DialogTitle className="sr-only">
                Photo {open + 1} of {n}: {manorPhotos[open].alt}
              </DialogTitle>
              <div className="relative aspect-video w-full">
                <Image src={manorPhotos[open].src} alt={manorPhotos[open].alt} fill sizes="96vw" className="object-contain" />
              </div>
              <div className="flex items-center justify-between gap-3 bg-black px-4 py-3 text-white">
                <p className="text-[0.9rem] opacity-85">
                  {open + 1} / {n} · {manorPhotos[open].alt}
                </p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <ChevronLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next photo" className="mr-10 grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Video tour */}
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
