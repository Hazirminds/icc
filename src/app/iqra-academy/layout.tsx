import "./iqra.css"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { IqraNav } from "@/components/iqra/iqra-nav"
import { PageGlow } from "@/components/site/page-glow"
import { ReadingProgress } from "@/components/site/reading-progress"

export default function IqraLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="iqra">
      <div id="top" />
      <SiteHeader />
      {/* The site's soft green-and-teal light, top to bottom (PageGlow). overflow-clip keeps sticky parts working. */}
      <main id="main" className="relative isolate overflow-x-clip">
        <PageGlow />
        <ReadingProgress />
        <IqraNav />
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
