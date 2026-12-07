"use client"

import { Menu } from "lucide-react"

import { site, wheelItems } from "@/lib/site-data"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/60">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-primary font-arabic text-lg text-primary-foreground">
            م
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-lg">{site.name}</span>
            <span className="text-xs text-muted-foreground">Cary, North Carolina</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {wheelItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={
                    item.id === "donate"
                      ? "ml-2 inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60"
                      : "inline-flex h-10 items-center rounded-full px-3 text-sm text-foreground/80 outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60"
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon-lg" className="size-11 lg:hidden" aria-label="Open menu" />}
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <SheetHeader>
              <SheetTitle className="font-heading text-xl">Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="px-4">
              <ul className="flex flex-col gap-1">
                {wheelItems.map((item) => (
                  <li key={item.id}>
                    <SheetClose
                      render={
                        <a
                          href={item.href}
                          className="flex min-h-12 flex-col justify-center rounded-lg px-3 py-2 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/60"
                        />
                      }
                    >
                      <span className="text-base font-medium">{item.label}</span>
                      <span className="text-sm text-muted-foreground">{item.description}</span>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
