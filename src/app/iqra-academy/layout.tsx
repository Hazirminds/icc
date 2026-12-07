import "./iqra.css"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { IqraNav } from "@/components/iqra/iqra-nav"

export default function IqraLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="iqra">
      <div id="top" />
      <SiteHeader />
      <IqraNav />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  )
}
