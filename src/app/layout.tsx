import type { Metadata, Viewport } from "next"
import { Amiri, Figtree, Geist_Mono, Newsreader } from "next/font/google"
import "./globals.css"

import { TooltipProvider } from "@/components/ui/tooltip"

const body = Figtree({ variable: "--font-body", subsets: ["latin"] })
const display = Newsreader({ variable: "--font-display", subsets: ["latin"] })
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Islamic Center of Cary",
  description: "Prayer times, programs, Iqra Academy, youth activities and ways to support the Islamic Center of Cary, North Carolina.",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#14211e" },
  ],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${amiri.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
