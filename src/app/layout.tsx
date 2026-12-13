import type { Metadata, Viewport } from "next"
import { Amiri, Cinzel_Decorative, Geist_Mono, Inter, Manrope, Outfit, Plus_Jakarta_Sans, Roboto_Slab } from "next/font/google"
import "./globals.css"

import { TooltipProvider } from "@/components/ui/tooltip"
import { ReceptionistProvider } from "@/components/site/receptionist"
import { FeedbackButton } from "@/components/site/feedback"
import { Toaster } from "@/components/ui/sonner"
import { FontPicker } from "@/components/site/font-picker"
import { SmoothScroll } from "@/components/site/smooth-scroll"

// Font options for review (see font-picker.tsx). Plus Jakarta Sans is the default.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] })
const robotoSlab = Roboto_Slab({ variable: "--font-roboto-slab", subsets: ["latin"] }) // carymasjid.org body text
const cinzel = Cinzel_Decorative({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "700"] }) // carymasjid.org headings
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] })
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] })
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
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${robotoSlab.variable} ${cinzel.variable} ${inter.variable} ${manrope.variable} ${outfit.variable} ${amiri.variable} ${mono.variable} antialiased`}>
      <head>
        {/* Review choices (colour, design) are applied before the page paints, so a page never shows
            the default green first and then switches. Choices live in this browser only. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search),d=document.documentElement,a=q.get("accent")||localStorage.getItem("icc-accent"),l=q.get("look")||localStorage.getItem("icc-look");if(a&&a!=="green"&&/^[a-z-]{2,20}$/.test(a))d.dataset.accent=a;if(l==="plain")d.dataset.look="plain"}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main"
          className="fixed -top-20 left-3 z-[100] rounded-xl bg-foreground px-4 py-2.5 font-bold text-white focus:top-3"
        >
          Skip to main content
        </a>
        <SmoothScroll />
        <TooltipProvider>
          <ReceptionistProvider>
            {children}
            <FeedbackButton />
          </ReceptionistProvider>
          <Toaster position="top-center" richColors theme="light" />
          <FontPicker />
        </TooltipProvider>
      </body>
    </html>
  )
}
