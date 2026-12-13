import type { Metadata } from "next"

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { MotionDemo } from "@/components/demo/motion-demo"

// A review page for the board: eleven animation and motion styles, each with ICC content.
// Not linked from the menus and hidden from search engines.
export const metadata: Metadata = {
  title: "Animation and motion (review)",
  robots: { index: false, follow: false },
}

export default function MotionDemoPage() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <MotionDemo />
      <SiteFooter />
    </>
  )
}
