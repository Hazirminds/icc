// Official brand marks from Simple Icons (Facebook, Instagram, YouTube and X), in brand colours.

import { SiFacebook, SiInstagram, SiX, SiYoutube } from "@icons-pack/react-simple-icons"

import { social } from "@/lib/contact-data"
import { cn } from "@/lib/utils"

const ICONS = { facebook: SiFacebook, instagram: SiInstagram, youtube: SiYoutube, x: SiX }

export function SocialLinks({ className, labels = false }: { className?: string; labels?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {social.map((s) => {
        const Icon = ICONS[s.id as keyof typeof ICONS]
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={labels ? undefined : `${s.label} (opens in a new tab)`}
              className={cn(
                "inline-flex min-h-11 items-center gap-2.5 rounded-full border bg-white font-medium text-foreground transition-colors hover:border-foreground/30",
                labels ? "px-4" : "size-11 justify-center",
              )}
            >
              <Icon aria-hidden size={18} color="default" />
              {labels && s.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
