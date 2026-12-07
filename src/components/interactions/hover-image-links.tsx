"use client";

import { useRef, useState, type FocusEvent, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";

export type HoverImageLink = {
  label: string;
  href: string;
  /** Shown while the link is hovered or focused. */
  image: string;
  /** Alt text for the preview image. */
  alt?: string;
  /** Small text on the right of the row (a category, a year). */
  meta?: string;
};

/*
 * How it works:
 * - One floating preview for the whole list. Every image is mounted once
 *   (decoded up front, so swapping is instant); only the hovered one shows.
 * - The preview follows the pointer through two springs (x, y), so it trails
 *   a little and settles. Its horizontal speed tilts it, like a card being
 *   dragged by its center. All of it runs on Motion values: no React render
 *   per pointer move.
 * - Keyboard: focusing a link shows its image next to it.
 * - Touch has no hover: the links simply work; no preview shows.
 * - Reduced motion: the preview sits on the pointer without trailing or tilt.
 */
export function HoverImageLinks({
  items,
  imageWidth = 320,
  imageHeight = 200,
  stiffness = 160,
  damping = 22,
  tilt = 10,
  className,
}: {
  items: HoverImageLink[];
  /** Preview size in px. */
  imageWidth?: number;
  imageHeight?: number;
  /** Follow spring: higher stiffness = tighter follow, higher damping = less overshoot. */
  stiffness?: number;
  damping?: number;
  /** Maximum tilt in degrees from horizontal speed. 0 turns it off. */
  tilt?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const shown = useRef(false);

  // Raw pointer position (container px) and the springs the preview follows.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spring = { stiffness, damping, mass: 0.5 };
  const x = useSpring(pointerX, reduceMotion ? { stiffness: 10000, damping: 1000 } : spring);
  const y = useSpring(pointerY, reduceMotion ? { stiffness: 10000, damping: 1000 } : spring);

  // Tilt from horizontal speed (px/s), clamped and softened by its own spring.
  const speed = useVelocity(x);
  const lean = useTransform(speed, [-1500, 0, 1500], [-tilt, 0, tilt], { clamp: true });
  const rotate = useSpring(lean, { stiffness: 200, damping: 25 });

  // Position in the container's own px (it may be scaled by a transform, e.g. a thumbnail).
  const local = (clientX: number, clientY: number) => {
    const box = containerRef.current;
    if (!box) return { x: 0, y: 0 };
    const rect = box.getBoundingClientRect();
    const scale = rect.width / (box.offsetWidth || rect.width || 1) || 1;
    return { x: (clientX - rect.left) / scale, y: (clientY - rect.top) / scale };
  };

  const moveTo = (point: { x: number; y: number }, jump: boolean) => {
    pointerX.set(point.x);
    pointerY.set(point.y);
    // First show: start under the pointer instead of flying in from the last spot.
    if (jump) {
      x.jump(point.x);
      y.jump(point.y);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    moveTo(local(event.clientX, event.clientY), !shown.current);
    shown.current = active !== null;
  };

  const show = (index: number, event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;
    moveTo(local(event.clientX, event.clientY), !shown.current);
    shown.current = true;
    setActive(index);
  };

  const hide = () => {
    shown.current = false;
    setActive(null);
  };

  // Keyboard: put the preview to the right of the focused link's text.
  const onFocus = (index: number, event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.matches(":focus-visible")) return;
    const label = event.currentTarget.querySelector("[data-label]") ?? event.currentTarget;
    const rect = label.getBoundingClientRect();
    moveTo(local(rect.right + imageWidth / 2 + 24, rect.top + rect.height / 2), true);
    shown.current = true;
    setActive(index);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerLeave={hide}
      className={cn("relative isolate w-full", className)}
    >
      <ul className="flex flex-col">
        {items.map((item, index) => {
          const dimmed = active !== null && active !== index;
          return (
            <li key={item.href + index} className="border-b border-neutral-200 first:border-t dark:border-neutral-800">
              <motion.a
                href={item.href}
                onPointerEnter={(event) => show(index, event)}
                onFocus={(event) => onFocus(index, event)}
                onBlur={hide}
                animate={{ opacity: dimmed ? 0.35 : 1 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group flex items-baseline justify-between gap-6 py-3 outline-none focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-8 md:py-4"
              >
                <motion.span
                  data-label
                  animate={{ x: active === index && !reduceMotion ? 10 : 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl dark:text-white"
                >
                  {item.label}
                </motion.span>
                {item.meta ? (
                  <span className="shrink-0 text-sm text-neutral-500 dark:text-neutral-400">{item.meta}</span>
                ) : null}
              </motion.a>
            </li>
          );
        })}
      </ul>

      {/* The floating preview: above the list, never takes the pointer. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10"
        style={{ x, y, rotate: reduceMotion ? 0 : rotate }}
      >
        <motion.div
          initial={false}
          animate={active !== null ? { opacity: 1, scale: 1 } : { opacity: 0, scale: reduceMotion ? 1 : 0.7 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          style={{ width: imageWidth, height: imageHeight, marginLeft: -imageWidth / 2, marginTop: -imageHeight / 2 }}
          className="relative overflow-hidden rounded-xl bg-neutral-100 shadow-[0_10px_30px_rgb(0_0_0/0.22)] ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
        >
          {items.map((item, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <motion.img
              key={item.image + index}
              src={item.image}
              alt={item.alt ?? ""}
              draggable={false}
              decoding="async"
              initial={false}
              animate={{ opacity: active === index ? 1 : 0, scale: active === index || reduceMotion ? 1 : 1.12 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

const asset = (path: string) => `https://assets.aceternity.com/components/${path}`;

const ITEMS: HoverImageLink[] = [
  { label: "Components", href: "https://ui.aceternity.com/components", meta: "Copy-paste UI", image: asset("liquid-glass.webp"), alt: "The Liquid Glass component" },
  { label: "Pages", href: "https://ui.aceternity.com/pages", meta: "Full landing pages", image: asset("product-landing-page-og.jpg"), alt: "The Product landing page" },
  { label: "Sections", href: "https://ui.aceternity.com/blocks", meta: "Blocks", image: asset("morphing-hero-section.webp"), alt: "A morphing hero section" },
  { label: "Templates", href: "https://ui.aceternity.com/templates", meta: "Complete websites", image: asset("inference-landing-page-og.webp"), alt: "The Inference landing page" },
  { label: "Interactions", href: "https://ui.aceternity.com/interactions", meta: "Micro-interactions", image: asset("text-highlight-illustration.webp"), alt: "A text highlight illustration" },
];

export default function HoverImageLinksDemo(props: Partial<Parameters<typeof HoverImageLinks>[0]>) {
  return (
    <HoverImageLinks
      items={ITEMS}
      className="w-[min(40rem,85vw)]"
      {...props}
    />
  );
}
