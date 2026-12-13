import type { Metadata } from "next"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { ScrollDemo } from "@/components/demo/scroll-demo"

// A review page for the board: ten modern scrolling styles, each shown with real ICC content.
// Not linked from the menus and hidden from search engines.
export const metadata: Metadata = {
  title: "Scrolling styles (review)",
  robots: { index: false, follow: false },
}

export default function ScrollDemoPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <ScrollDemo />
      <SiteFooter />
    </>
  )
}
