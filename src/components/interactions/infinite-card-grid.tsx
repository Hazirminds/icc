"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "motion/react";
import { cn } from "@/lib/utils";

export type GridCard = {
  id: string;
  title: string;
  /** One short line under the title in the detail view. */
  subtitle?: string;
  image: string;
  /** The detail view's button links here (hidden without it). */
  href?: string;
  /** The button's text. */
  cta?: string;
};

type Rect = { x: number; y: number; width: number; height: number };

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const mod = (value: number, n: number) => ((value % n) + n) % n;

/*
 * How it works:
 * - An endless plane of cards: drag (or scroll / trackpad) to pan in any
 *   direction; it keeps gliding after a release, with the release speed.
 * - Only the cards in view (plus one ring around it) are mounted. The pan is
 *   two Motion values on one wrapper transform, so moving does not render
 *   React; React renders only when a new row or column comes into view.
 * - Each cell shows an item by its position, offset per row, so neighbours
 *   differ and the pattern never looks tiled.
 * - Click a card: its image flies from the card to the middle (a single
 *   element, from the card's measured box), the grid fades back, then the
 *   title, a line of detail and a button rise in. Close (×, Escape or a
 *   click outside) flies it back into its card.
 * - Reduced motion: no glide after a flick, and the detail fades in place.
 */
export function InfiniteCardGrid({
  items,
  cardWidth = 260,
  cardHeight = 180,
  gap = 28,
  scrollToPan = true,
  momentum = 0.35,
  className,
}: {
  items: GridCard[];
  /** Card size in px. */
  cardWidth?: number;
  cardHeight?: number;
  /** Space between cards in px. */
  gap?: number;
  /**
   * Wheel and trackpad scroll pan the grid (and do not scroll the page).
   * Turn off for small previews, so the page around them keeps scrolling.
   */
  scrollToPan?: boolean;
  /** Glide after a release, in seconds of the release speed (0 = none). */
  momentum?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [selected, setSelected] = useState<{ item: GridCard; from: Rect; key: string } | null>(null);
  // The opened card stays hidden until the image has flown back into it.
  const [hiddenKey, setHiddenKey] = useState<string | null>(null);

  // Pan offset in px, and the first visible column / row it implies.
  const panX = useMotionValue(0);
  const panY = useMotionValue(0);
  const cellW = cardWidth + gap;
  const cellH = cardHeight + gap;
  const [origin, setOrigin] = useState({ col: 0, row: 0 });
  const glide = useRef<AnimationPlaybackControls[]>([]);
  const drag = useRef<{ x: number; y: number; t: number; vx: number; vy: number; moved: number } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(() => setSize({ width: container.offsetWidth, height: container.offsetHeight }));
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const syncOrigin = () => {
    const col = Math.floor(-panX.get() / cellW);
    const row = Math.floor(-panY.get() / cellH);
    setOrigin((current) => (current.col === col && current.row === row ? current : { col, row }));
  };
  useMotionValueEvent(panX, "change", syncOrigin);
  useMotionValueEvent(panY, "change", syncOrigin);

  // Start with a card centered.
  useEffect(() => {
    if (!size.width) return;
    panX.set(size.width / 2 - cardWidth / 2);
    panY.set(size.height / 2 - cardHeight / 2);
    // Only on first layout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width > 0]);

  const stopGlide = () => {
    for (const control of glide.current) control.stop();
    glide.current = [];
  };

  // The box may be scaled by a transform (a thumbnail): convert to its own px.
  const ratio = () => {
    const box = containerRef.current;
    if (!box) return 1;
    return box.getBoundingClientRect().width / (box.offsetWidth || 1) || 1;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (selected || event.button !== 0) return;
    stopGlide();
    drag.current = { x: event.clientX, y: event.clientY, t: performance.now(), vx: 0, vy: 0, moved: 0 };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const scale = ratio();
    const dx = (event.clientX - d.x) / scale;
    const dy = (event.clientY - d.y) / scale;
    const now = performance.now();
    const dt = Math.max(now - d.t, 1) / 1000;
    d.moved += Math.hypot(dx, dy);
    // Capture once it is a drag, so a plain click still reaches the card.
    if (d.moved > 4 && !event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    d.vx = d.vx * 0.5 + (dx / dt) * 0.5;
    d.vy = d.vy * 0.5 + (dy / dt) * 0.5;
    d.x = event.clientX;
    d.y = event.clientY;
    d.t = now;
    panX.set(panX.get() + dx);
    panY.set(panY.get() + dy);
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || reduceMotion || d.moved < 4 || momentum <= 0) return;
    // A stale flick (held still before release) does not glide.
    if (performance.now() - d.t > 80) return;
    // Momentum: travel on in the release direction, a distance that grows with
    // the flick speed (`momentum` s of it, capped), on a spring that starts at
    // that speed and settles without overshoot.
    const cap = 1600;
    const vx = Math.max(-cap * 4, Math.min(cap * 4, d.vx));
    const vy = Math.max(-cap * 4, Math.min(cap * 4, d.vy));
    const reach = (v: number) => Math.max(-cap, Math.min(cap, v * momentum));
    glide.current = [
      animate(panX, panX.get() + reach(vx), { type: "spring", velocity: vx, bounce: 0, duration: 0.9 }),
      animate(panY, panY.get() + reach(vy), { type: "spring", velocity: vy, bounce: 0, duration: 0.9 }),
    ];
  };

  // Wheel / trackpad pans the plane (both axes). Native listener: React's is passive.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !scrollToPan) return;
    const onWheel = (event: WheelEvent) => {
      if (selected) return;
      event.preventDefault();
      stopGlide();
      panX.set(panX.get() - event.deltaX);
      panY.set(panY.get() - event.deltaY);
    };
    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, [selected, panX, panY, scrollToPan]);

  // Escape closes the detail.
  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const open = (item: GridCard, key: string, element: HTMLElement) => {
    if (drag.current && drag.current.moved >= 4) return;
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;
    const rect = element.getBoundingClientRect();
    const scale = ratio();
    stopGlide();
    setHiddenKey(key);
    setSelected({
      item,
      key,
      from: {
        x: (rect.left - box.left) / scale,
        y: (rect.top - box.top) / scale,
        width: rect.width / scale,
        height: rect.height / scale,
      },
    });
  };

  // The detail image: as wide as fits, centered, a little above the middle (room for the text).
  const target: Rect = (() => {
    const width = Math.min(size.width * 0.62, 560, ((size.height * 0.5) / cardHeight) * cardWidth);
    const height = (width / cardWidth) * cardHeight;
    return { x: (size.width - width) / 2, y: Math.max(16, (size.height - height) / 2 - 28), width, height };
  })();

  // Cells in view, plus one ring around it.
  const cols = Math.ceil(size.width / cellW) + 2;
  const rows = Math.ceil(size.height / cellH) + 2;
  const cells: { key: string; col: number; row: number; item: GridCard }[] = [];
  if (items.length && size.width) {
    for (let r = origin.row - 1; r < origin.row - 1 + rows; r++) {
      for (let c = origin.col - 1; c < origin.col - 1 + cols; c++) {
        cells.push({ key: `${c}:${r}`, col: c, row: r, item: items[mod(c + r * 3, items.length)] });
      }
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "relative h-[32rem] w-full touch-none overflow-hidden select-none",
        selected ? "cursor-default" : "cursor-grab active:cursor-grabbing",
        className,
      )}
    >
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: panX, y: panY }}
        animate={{ opacity: selected ? 0.5 : 1 }}
        transition={{ duration: 0.35, ease: EASE_OUT }}
      >
        {cells.map(({ key, col, row, item }) => {
          const hidden = hiddenKey === key;
          return (
            <motion.button
              key={key}
              type="button"
              aria-label={`Open ${item.title}`}
              tabIndex={selected ? -1 : 0}
              onClick={(event) => open(item, key, event.currentTarget)}
              whileHover={selected || reduceMotion ? undefined : { scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              style={{ left: col * cellW, top: row * cellH, width: cardWidth, height: cardHeight, opacity: hidden ? 0 : 1 }}
              className="absolute cursor-pointer overflow-hidden rounded-xl bg-neutral-100 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_18px_rgb(0_0_0/0.06)] ring-1 ring-black/5 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:bg-neutral-800 dark:ring-white/10 dark:focus-visible:ring-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" draggable={false} decoding="async" className="pointer-events-none size-full object-cover" />
            </motion.button>
          );
        })}
      </motion.div>

      <AnimatePresence onExitComplete={() => setHiddenKey(null)}>
        {selected ? (
          <motion.div
            key={selected.key}
            role="dialog"
            aria-modal="true"
            aria-label={selected.item.title}
            className="absolute inset-0 z-10"
          >
            {/* A soft scrim keeps the grid out of the way; a click on it closes the detail. */}
            <motion.button
              type="button"
              aria-label="Close"
              tabIndex={-1}
              onClick={() => setSelected(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.3, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } }}
              className="absolute inset-0 cursor-default bg-white/70 backdrop-blur-[2px] dark:bg-neutral-950/70"
            />
            <motion.div
              initial={reduceMotion ? { opacity: 0, left: target.x, top: target.y, width: target.width, height: target.height } : { left: selected.from.x, top: selected.from.y, width: selected.from.width, height: selected.from.height }}
              animate={{ opacity: 1, left: target.x, top: target.y, width: target.width, height: target.height }}
              exit={reduceMotion ? { opacity: 0 } : { left: selected.from.x, top: selected.from.y, width: selected.from.width, height: selected.from.height }}
              transition={{ type: "spring", duration: 0.55, bounce: 0.12 }}
              className="pointer-events-none absolute overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_rgb(0_0_0/0.12)] ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.item.image} alt="" draggable={false} className="size-full object-cover" />
            </motion.div>

            {/* Caption: one row as wide as the image. */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT, delay: reduceMotion ? 0 : 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              style={{ left: target.x, top: target.y + target.height + 14, width: target.width }}
              className="absolute flex items-center gap-3"
            >
              {/* Inset past the image's rounded corner, so the text lines up with its visible edge. */}
              <div className="min-w-0 flex-1 pl-1.5">
                <h3 className="truncate text-sm font-medium text-neutral-950 dark:text-white">{selected.item.title}</h3>
                {selected.item.subtitle ? (
                  <p className="truncate text-sm text-neutral-500 dark:text-neutral-400">{selected.item.subtitle}</p>
                ) : null}
              </div>
              {selected.item.href ? (
                <a
                  href={selected.item.href}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-neutral-950 transition-colors outline-none hover:bg-neutral-950/5 focus-visible:ring-2 focus-visible:ring-neutral-400/60 dark:text-white dark:hover:bg-white/10"
                >
                  {selected.item.cta ?? "View"}
                  <svg viewBox="0 0 16 16" aria-hidden className="size-3.5 text-neutral-400" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3.5 10.5 8 6 12.5" />
                  </svg>
                </a>
              ) : null}
              <button
                type="button"
                aria-label="Close"
                autoFocus
                onClick={() => setSelected(null)}
                className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-400 transition-colors outline-none hover:bg-neutral-950/5 hover:text-neutral-700 focus-visible:ring-2 focus-visible:ring-neutral-400/60 dark:hover:bg-white/10 dark:hover:text-neutral-200"
              >
                <svg viewBox="0 0 16 16" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const asset = (path: string) => `https://assets.aceternity.com/components/${path}`;

const ITEMS: GridCard[] = [
  { id: "liquid-glass", title: "Liquid Glass", subtitle: "Component", image: asset("liquid-glass.webp") },
  { id: "3d-globe", title: "3D Globe", subtitle: "Component", image: asset("3d-globe.webp") },
  { id: "animated-beam-path", title: "Animated Beam Path", subtitle: "Component", image: asset("animated-beam-path.webp") },
  { id: "ascii-art", title: "ASCII Art", subtitle: "Component", image: asset("ascii-art.webp") },
  { id: "canvas-text", title: "Canvas Text", subtitle: "Component", image: asset("canvas-text.webp") },
  { id: "chromatic-image", title: "Chromatic Image", subtitle: "Component", image: asset("chromatic-image.webp") },
  { id: "cloud-shader", title: "Cloud Shader", subtitle: "Component", image: asset("cloud-shader.webp") },
  { id: "dynamic-island", title: "Dynamic Island", subtitle: "Component", image: asset("dynamic-island.webp") },
  { id: "draggable-cards", title: "Draggable Cards", subtitle: "Component", image: asset("draggable-cards.webp") },
  { id: "morphing-hero", title: "Morphing Hero Section", subtitle: "Section", image: asset("morphing-hero-section.webp") },
  { id: "dither-features", title: "Dither Features", subtitle: "Section", image: asset("dither-features.webp") },
  { id: "text-highlight", title: "Text Highlight", subtitle: "Interaction", image: asset("text-highlight-illustration.webp") },
].map((item) => ({ ...item, href: "https://ui.aceternity.com/components", cta: "Browse components" }));

export default function InfiniteCardGridDemo({
  thumbnail = false,
  ...props
}: Partial<Parameters<typeof InfiniteCardGrid>[0]> & {
  /** Rendered as a small preview (a gallery tile): the wheel scrolls the page, not the grid. */
  thumbnail?: boolean;
}) {
  return (
    <InfiniteCardGrid items={ITEMS} scrollToPan={!thumbnail} className="absolute inset-0 h-auto w-auto" {...props} />
  );
}
