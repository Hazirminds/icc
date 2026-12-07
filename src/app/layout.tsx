import type { Metadata, Viewport } from "next"
import { Amiri, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

import { TooltipProvider } from "@/components/ui/tooltip"
import { ReceptionistProvider } from "@/components/site/receptionist"
import { FeedbackButton } from "@/components/site/feedback"
import { Toaster } from "@/components/ui/sonner"

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] })
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.carymasjid.org"),
  title: { default: "Islamic Center of Cary | Masjid in Cary, NC", template: "%s | Islamic Center of Cary" },
  description: "Prayer times, Jumuʼah, events, Iqra Academy, ICC Youth, the Le Crystal Manor banquet hall and ways to give at the Islamic Center of Cary (Cary Masjid), North Carolina.",
  applicationName: "Islamic Center of Cary",
  openGraph: {
    type: "website",
    siteName: "Islamic Center of Cary",
    locale: "en_US",
    images: [{ url: "/media/masjid-poster.jpg", width: 960, height: 540, alt: "The prayer hall of the Islamic Center of Cary" }],
  },
  twitter: { card: "summary_large_image", site: "@CaryMasjid" },
  alternates: { canonical: "/" },
}

export const viewport: Viewport = {
  themeColor: "#f7f8f8",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${amiri.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main"
          className="fixed -top-20 left-3 z-[100] rounded-xl bg-foreground px-4 py-2.5 font-bold text-white focus:top-3"
        >
          Skip to main content
        </a>
        <TooltipProvider>
          <ReceptionistProvider>
            {children}
            <FeedbackButton />
          </ReceptionistProvider>
          <Toaster position="top-center" richColors theme="light" />
        </TooltipProvider>
      </body>
    </html>
  )
}
