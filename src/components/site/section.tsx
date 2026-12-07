import { BlurFade } from "@/components/ui/blur-fade"
import { cn } from "@/lib/utils"

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string
  eyebrow?: string
  title: string
  intro?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <BlurFade inView offset={8} duration={0.6}>
          <header className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-accent-foreground">{eyebrow}</p>
            )}
            <h2 id={`${id}-title`} className="text-4xl leading-tight sm:text-5xl">
              {title}
            </h2>
            {intro && <p className="mt-4 text-lg text-muted-foreground">{intro}</p>}
          </header>
        </BlurFade>
        {children}
      </div>
    </section>
  )
}
