"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { wrap } from "motion";
import {
  ArrowUp,
  BookOpen,
  Bird,
  CornerLeftUp,
  Feather,
  Hexagon,
  Leaf,
  Map as MapIcon,
  Menu,
  MessageCircle,
  Mountain,
  Orbit,
  Sailboat,
  Waves,
  X,
} from "lucide-react";

export default function HeroWithFluidGradientAndPlanner() {
  return <DriftmapHero />;
}

type Mode = "itinerary" | "guide";

const NAV_LINKS = ["Product", "Destinations", "Studios", "Journal", "Pricing"];

const MODES: { id: Mode; label: string; icon: ComponentType<{ className?: string }>; placeholder: string }[] = [
  { id: "itinerary", label: "Itinerary", icon: MapIcon, placeholder: "Lisbon, 5 slow days, great food" },
  { id: "guide", label: "Guide", icon: BookOpen, placeholder: "Kyoto's quiet temples, on foot" },
];

const PARTNERS: { name: string; icon: ComponentType<{ className?: string }>; className: string }[] = [
  { name: "Halcyon", icon: Bird, className: "font-semibold tracking-[-0.02em]" },
  { name: "KESTREL", icon: Feather, className: "font-bold tracking-[0.08em] text-[0.95em]" },
  { name: "oakline", icon: Leaf, className: "font-medium tracking-[-0.03em] lowercase" },
  { name: "Marisol", icon: Waves, className: "font-semibold italic tracking-[-0.02em]" },
  { name: "Tallgrass", icon: Mountain, className: "font-bold tracking-[-0.04em]" },
  { name: "QUILLON", icon: Hexagon, className: "font-medium tracking-[0.14em] text-[0.85em]" },
  { name: "Bramble & Co", icon: Sailboat, className: "font-semibold tracking-[-0.02em]" },
  { name: "vantor", icon: Orbit, className: "font-bold tracking-[-0.05em]" },
];

const pill =
  "items-center justify-center rounded-full text-sm whitespace-nowrap font-medium transition-[background-color,box-shadow] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2438e8] dark:shadow-none dark:focus-visible:outline-[#7ea8ff]";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function usePillMotion() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return {};
  return {
    whileHover: { y: -1 },
    whileTap: { scale: 0.96 },
    transition: { duration: 0.15, ease: "easeOut" as const },
  };
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const BLOBS: {
  className: string;
  initial?: Record<string, number | string>;
  animate: Record<string, number | string>;
  duration: number;
  startReversed?: boolean;
}[] = [
  {
    className:
      "-right-[15%] -bottom-[30%] h-[95%] w-[80%] rounded-full bg-[radial-gradient(closest-side,#0a45c6,#0b52d6_50%,transparent)] blur-3xl",
    animate: { x: "-8%", y: "-6%", rotate: 8, scale: 1.08 },
    duration: 24,
  },
  {
    className:
      "-bottom-[25%] left-[20%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,#0b4fd2,#1463e4_55%,transparent)] blur-3xl",
    animate: { x: "10%", y: "-4%", rotate: -6, scale: 1.12 },
    duration: 28,
  },
  {
    className:
      "top-[8%] -right-[12%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,#1f7af2,#6fb2ff_55%,transparent)] blur-3xl",
    animate: { x: "-12%", y: "8%", scale: 0.92 },
    duration: 20,
  },
  {
    className:
      "top-[35%] -left-[18%] h-[75%] w-[50%] rounded-full bg-[radial-gradient(closest-side,#2a8cf5,#8cc4ff_60%,transparent)] blur-3xl",
    initial: { x: "10%", y: "-4%", rotate: -6, scale: 1.12 },
    animate: { x: "0%", y: "0%", rotate: 0, scale: 1 },
    duration: 32,
  },
  {
    className:
      "top-[25%] left-[4%] h-[130%] w-[16%] bg-[linear-gradient(90deg,transparent,rgba(235,244,255,.9),transparent)] blur-2xl",
    initial: { rotate: -34, opacity: 1 },
    animate: { x: "6%", y: "-4%", rotate: -26, opacity: 0.7 },
    duration: 18,
  },
];

function Logo() {
  return (
    <a
      href="#"
      className="flex items-center gap-2 rounded-md text-[17px] font-bold tracking-[-0.03em] text-[#0b1220] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2438e8] dark:text-white dark:focus-visible:outline-[#7ea8ff]"
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" className="fill-[#0b1220] dark:fill-white" />
        <path d="M12 4.5 15 12l-3 7.5L9 12Z" className="fill-white dark:fill-[#05070d]" />
        <path d="M12 4.5 15 12H9Z" fill="#5aa2ff" />
      </svg>
      Driftmap
    </a>
  );
}

function FluidBackground() {
  const reduceMotion = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(175deg,#f4f7fb_0%,#eaf2fd_30%,#5ea5fb_48%,#1a70ea_62%,#0b52d6_82%,#0a47c8_100%)] dark:bg-[linear-gradient(175deg,#05070d_0%,#060b18_32%,#0a1f4d_52%,#0b2f7a_70%,#0c3a9c_88%,#0d42b0_100%)]"
    >
      <div className="absolute inset-0 dark:opacity-60">
        {BLOBS.map((blob, i) => (
          <motion.div
            key={i}
            className={`absolute will-change-transform ${blob.className}`}
            initial={blob.initial ?? { x: "0%", y: "0%", rotate: 0, scale: 1 }}
            animate={reduceMotion ? undefined : blob.animate}
            transition={{
              duration: blob.duration,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 top-0 h-[40%] bg-[linear-gradient(180deg,#f4f7fb_40%,rgba(244,247,251,0))] dark:bg-[linear-gradient(180deg,#05070d_40%,rgba(5,7,13,0))]" />
      <div className="absolute inset-0 opacity-[0.14] mix-blend-overlay dark:opacity-[0.08]" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pillMotion = usePillMotion();
  const reduceMotion = useReducedMotion();

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-8 px-5 py-4 sm:px-8 sm:py-5">
        <Logo />
        <ul className="hidden items-center gap-1 min-[900px]:flex">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="rounded-full px-3 py-2 text-sm font-medium text-[#0b1220]/80 transition-colors duration-150 hover:bg-[#0b1220]/5 hover:text-[#0b1220] focus-visible:outline-2 focus-visible:outline-[#2438e8] dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:outline-[#7ea8ff]"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <motion.a
            href="#"
            {...pillMotion}
            className={`${pill} hidden h-10 bg-white/90 px-4 text-[#0b1220] shadow-[0_0_0_1px_rgba(11,18,32,.08),0_1px_2px_rgba(11,18,32,.06)] hover:bg-white sm:inline-flex dark:bg-white/10 dark:text-white dark:inset-ring dark:inset-ring-white/10 dark:hover:bg-white/15`}
          >
            Talk to us
          </motion.a>
          <motion.a
            href="#"
            {...pillMotion}
            className={`${pill} inline-flex h-10 bg-[#2438e8] px-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_1px_2px_rgba(36,56,232,.4)] hover:bg-[#1c2ec4]`}
          >
            Start planning<span className="hidden sm:inline">&nbsp;free</span>
          </motion.a>
          <motion.button
            type="button"
            {...pillMotion}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={`${pill} inline-flex size-10 bg-white/90 text-[#0b1220] shadow-[0_0_0_1px_rgba(11,18,32,.08)] hover:bg-white min-[900px]:hidden dark:bg-white/10 dark:text-white dark:inset-ring dark:inset-ring-white/10 dark:hover:bg-white/15`}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </motion.button>
        </div>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            style={{ transformOrigin: "top center" }}
            className="mx-3 rounded-2xl bg-white/95 p-2 shadow-[0_0_0_1px_rgba(11,18,32,.06),0_12px_32px_-8px_rgba(11,18,32,.2)] backdrop-blur min-[900px]:hidden dark:bg-neutral-900/95 dark:shadow-none dark:inset-ring dark:inset-ring-white/10"
          >
            <ul>
              {[...NAV_LINKS, "Talk to us"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="block rounded-xl px-3 py-3 text-[15px] font-medium text-[#0b1220] hover:bg-[#0b1220]/5 focus-visible:outline-2 focus-visible:outline-[#2438e8] dark:text-white dark:hover:bg-white/5 dark:focus-visible:outline-[#7ea8ff]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function ModeToggle({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  const index = MODES.findIndex((m) => m.id === mode);
  const reduceMotion = useReducedMotion();
  return (
    <div
      role="group"
      aria-label="What to create"
      className="relative grid grid-cols-2 rounded-full bg-[#0a2a6b]/45 p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] backdrop-blur-md dark:bg-white/5 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)]"
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_1px_3px_rgba(11,18,32,.15)] dark:shadow-none"
        initial={false}
        animate={{ x: `${index * 100}%` }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.2, 0, 0, 1] }}
      />
      {MODES.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={mode === id}
          onClick={() => onChange(id)}
          className="relative z-10 flex h-8 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2438e8] dark:focus-visible:outline-[#7ea8ff] aria-pressed:text-[#0b1220] aria-[pressed=false]:text-white aria-[pressed=false]:hover:bg-white/10"
        >
          <Icon className="size-3.5" />
          {label}
        </button>
      ))}
    </div>
  );
}

function PlanForm() {
  const [mode, setMode] = useState<Mode>("itinerary");
  const inputId = useId();
  const active = MODES.find((m) => m.id === mode)!;
  const pillMotion = usePillMotion();

  return (
    <div className="flex w-full flex-col items-center">
      <ModeToggle mode={mode} onChange={setMode} />
      <form onSubmit={(e) => e.preventDefault()} className="mt-5 w-full max-w-[26rem]">
        <label htmlFor={inputId} className="sr-only">
          Describe your trip
        </label>
        <div className="flex items-center gap-2 rounded-[20px] bg-white p-2 pl-5 shadow-[0_0_0_1px_rgba(11,18,32,.04),0_10px_30px_-12px_rgba(10,75,208,.45)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white dark:bg-neutral-900 dark:shadow-none dark:inset-ring dark:inset-ring-white/10">
          <input
            id={inputId}
            type="text"
            autoComplete="off"
            placeholder={active.placeholder}
            className="h-10 min-w-0 flex-1 bg-transparent text-[15px] text-[#0b1220] placeholder:text-[#0b1220]/45 focus:outline-none dark:text-white dark:placeholder:text-white/40"
          />
          <motion.button
            type="submit"
            {...pillMotion}
            aria-label={`Create ${active.label.toLowerCase()}`}
            className={`${pill} inline-flex size-10 shrink-0 bg-[#2438e8] text-white hover:bg-[#1c2ec4]`}
          >
            <ArrowUp className="size-4" strokeWidth={2.25} />
          </motion.button>
        </div>
      </form>
      <a
        href="#"
        className="mt-4 flex items-center gap-1.5 rounded-md text-[13px] font-medium text-white [text-shadow:0_1px_8px_rgba(10,60,180,.45)] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <CornerLeftUp className="size-4" />
        Try it with your next trip
      </a>
    </div>
  );
}

function ShimmerChip({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const base =
    "mx-0.5 inline-block rounded-full px-2 py-0.5 font-medium tabular-nums shadow-[0_0_0_1px_rgba(11,18,32,.1)] dark:shadow-[0_0_0_1px_rgba(255,255,255,.15)]";

  if (reduceMotion) return <span className={`${base} text-[#0b1220] dark:text-white`}>{children}</span>;

  return (
    <motion.span
      className={`${base} bg-[linear-gradient(100deg,#0b1220_40%,#2f7cf6_50%,#0b1220_60%)] bg-clip-text text-transparent dark:bg-[linear-gradient(100deg,#ffffff_40%,#7ea8ff_50%,#ffffff_60%)]`}
      style={{
        backgroundSize: "250% 100%",
        WebkitBackgroundClip: "text",
      }}
      initial={{ backgroundPosition: "150% 0%" }}
      animate={{ backgroundPosition: "-50% 0%" }}
      transition={{ duration: 3.5, ease: "easeInOut", repeat: Infinity }}
    >
      {children}
    </motion.span>
  );
}

const MARQUEE_DURATION = 40;

function PartnerMarquee() {
  const reduceMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const [rowWidth, setRowWidth] = useState(0);
  const [copies, setCopies] = useState(2);
  const paused = useRef(false);
  const x = useMotionValue(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    const rowEl = rowRef.current;
    if (!viewport || !rowEl) return;
    const measure = () => {
      const width = rowEl.getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      if (!width || !viewportWidth) return;
      setRowWidth(width);
      setCopies(Math.max(2, Math.ceil(viewportWidth / width) + 1));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(rowEl);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused.current || !rowWidth) return;
    const speed = rowWidth / MARQUEE_DURATION;
    x.set(wrap(-rowWidth, 0, x.get() - speed * (delta / 1000)));
  });

  const row = (index: number) => (
    <ul
      key={index}
      ref={index === 0 ? rowRef : undefined}
      aria-hidden={index > 0 || undefined}
      className="flex shrink-0 items-center gap-14 pr-14"
    >
      {PARTNERS.map(({ name, icon: Icon, className }) => (
        <li key={name} className={`flex items-center gap-2 text-xl whitespace-nowrap text-[#0b1220]/40 dark:text-white/40 ${className}`}>
          <Icon className="size-5" />
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="dm-partners" className="w-full py-12 sm:py-14">
      <p id="dm-partners" className="px-5 text-center text-sm text-balance text-[#0b1220]/60 dark:text-white/60">
        Trusted by <ShimmerChip>12k travelers</ShimmerChip> and the tour studios that plan for them
      </p>
      <div
        ref={viewportRef}
        className="mt-8 w-full overflow-hidden [contain:inline-size] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      >
        <motion.div
          className="flex w-max will-change-transform"
          style={{ x }}
          onHoverStart={() => (paused.current = true)}
          onHoverEnd={() => (paused.current = false)}
        >
          {Array.from({ length: copies }, (_, i) => row(i))}
        </motion.div>
      </div>
    </section>
  );
}

export function DriftmapHero() {
  const pillMotion = usePillMotion();
  return (
    <div className="min-h-dvh w-full bg-white font-sans text-[#0b1220] antialiased dark:bg-neutral-950 dark:text-white">
      <div className="p-2 sm:p-3">
        <section className="relative isolate flex min-h-[min(46rem,92dvh)] flex-col overflow-hidden rounded-[20px] sm:rounded-[24px]">
          <FluidBackground />
          <Nav />
          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
            <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              Plan trips that feel
              <br className="hidden sm:block" /> like you planned them
            </h1>
            <p className="mt-5 max-w-[27rem] text-[15px] leading-relaxed text-pretty text-[#0b1220]/75 dark:text-white/70">
              Tell Driftmap where you&apos;re headed and it drafts a day-by-day route around your pace, budget and
              taste. No spreadsheets. No forty open tabs.
            </p>
            <div className="mt-12 w-full">
              <PlanForm />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 hidden rounded-[inherit] inset-ring inset-ring-white/10 dark:block"
          />
        </section>
      </div>

      <PartnerMarquee />

      <motion.a
        href="#"
        {...pillMotion}
        aria-label="Open chat"
        className={`${pill} fixed right-5 bottom-5 z-30 inline-flex size-12 bg-[#2438e8] text-white shadow-[0_8px_24px_-6px_rgba(36,56,232,.6)] hover:bg-[#1c2ec4]`}
      >
        <MessageCircle className="size-5" />
      </motion.a>
    </div>
  );
}
