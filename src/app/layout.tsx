import type { Metadata, Viewport } from "next"
import { Amiri, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

import { TooltipProvider } from "@/components/ui/tooltip"
import { ReceptionistProvider } from "@/components/site/receptionist"

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] })
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Islamic Center of Cary",
  description:
    "Prayer times, Jumuʼah, programs, Iqra Academy, youth activities and ways to support the Islamic Center of Cary, North Carolina.",
}

export const viewport: Viewport = {
  themeColor: "#f6f6f2",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${amiri.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main-menu"
          className="fixed -top-20 left-3 z-[100] rounded-xl bg-foreground px-4 py-2.5 font-bold text-white focus:top-3"
        >
          Skip to the main menu
        </a>
        <TooltipProvider>
          <ReceptionistProvider>{children}</ReceptionistProvider>
        </TooltipProvider>
      </body>
    </html>
  )
}
