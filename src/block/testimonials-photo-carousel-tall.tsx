"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Maya Ortiz",
    role: "Shift supervisor at Redwood Pack",
    quote:
      "I stopped walking the floor with a clipboard. The tablet already knew what was late.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Theo Marsh",
    role: "Plant manager at Ironclad",
    quote:
      "We did not need a six-month rollout. We had a working tool before the next inventory.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Noah Ellison",
    role: "Site lead at Crosslot",
    quote:
      "If it takes a training day, my crew will ignore it. This one they opened and used.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Priya Nair",
    role: "Dispatch lead at Harborline",
    quote:
      "Jobs used to live in a group chat. Now they show up where the driver already looks.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Lucia Voss",
    role: "Warehouse lead at Northstar",
    quote:
      "Customers stopped asking if we could track the order. They could see it themselves.",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Owen Drake",
    role: "Director of ops at Kite & Co",
    quote:
      "I can see a stuck line before anyone calls me. That is the whole point of the board.",
    image:
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Amara Singh",
    role: "Crew chief at Lumen Field",
    quote:
      "We used to lose an hour every morning to the standup. The board is the standup now.",
    image:
      "https://images.unsplash.com/photo-1501786223405-6d024d7c3b8d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

function useCardHeights() {
  const [heights, setHeights] = useState({
    expanded: "20rem",
    collapsed: "14rem",
  });

  useLayoutEffect(() => {
    const sm = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");

    const apply = () => {
      if (lg.matches) {
        setHeights({ expanded: "32rem", collapsed: "24rem" });
        return;
      }
      if (sm.matches) {
        setHeights({ expanded: "24rem", collapsed: "18rem" });
        return;
      }
      setHeights({ expanded: "20rem", collapsed: "14rem" });
    };

    apply();
    sm.addEventListener("change", apply);
    lg.addEventListener("change", apply);
    return () => {
      sm.removeEventListener("change", apply);
      lg.removeEventListener("change", apply);
    };
  }, []);

  return heights;
}

export default function TestimonialsPhotoCarouselTall() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardStep, setCardStep] = useState(0);
  const headingId = useId();
  const reduceMotion = useReducedMotion();
  const heights = useCardHeights();

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.75, bounce: 0.1 };

  useLayoutEffect(() => {
    const read = () => {
      const row = rowRef.current;
      const card = row?.querySelector("button");
      if (!row || !card) return;
      const gap = Number.parseFloat(getComputedStyle(row).columnGap) || 0;
      setCardStep(card.getBoundingClientRect().width + gap);
    };

    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  const select = (index: number) => {
    setActiveIndex(Math.min(testimonials.length - 1, Math.max(0, index)));
  };

  const move = (direction: number) => {
    select(activeIndex + direction);
  };

  return (
    <section
      aria-labelledby={headingId}
      className="w-full min-w-0 max-w-full bg-white py-12 text-neutral-950 sm:py-16 lg:py-20 dark:bg-neutral-950 dark:text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10">
        <h2
          id={headingId}
          className="min-w-0 text-3xl font-semibold tracking-tight text-pretty sm:text-4xl lg:text-6xl dark:text-white"
        >
          <span className="sm:block">Ask the people</span>{" "}
          <span className="sm:block">who still run the shift</span>
        </h2>
        <div className="flex shrink-0 gap-2">
          <motion.button
            type="button"
            aria-label="Show previous story"
            disabled={activeIndex === 0}
            onClick={() => move(-1)}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={spring}
            className="relative grid size-10 place-items-center rounded-full bg-white ring-1 ring-black/10 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-neutral-900 dark:ring-white/15 dark:focus-visible:outline-white"
          >
            <IconChevronLeft
              aria-hidden="true"
              className="size-6 shrink-0 stroke-neutral-950 dark:stroke-white"
            />
            <span
              className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
              aria-hidden="true"
            />
          </motion.button>
          <motion.button
            type="button"
            aria-label="Show next story"
            disabled={activeIndex === testimonials.length - 1}
            onClick={() => move(1)}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={spring}
            className="relative grid size-10 place-items-center rounded-full bg-white ring-1 ring-black/10 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-neutral-900 dark:ring-white/15 dark:focus-visible:outline-white"
          >
            <IconChevronRight
              aria-hidden="true"
              className="size-6 shrink-0 stroke-neutral-950 dark:stroke-white"
            />
            <span
              className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Crew stories"
        className="mt-8 w-full min-w-0 overflow-x-clip sm:mt-12"
      >
        <motion.div
          ref={rowRef}
          initial={false}
          animate={{ x: -activeIndex * cardStep }}
          transition={spring}
          className="flex w-max items-start gap-2.5 pt-1 pb-2 pl-[max(1rem,calc((100vw-80rem)/2+1rem))] sm:gap-3 sm:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {testimonials.map((testimonial, index) => {
            const expanded = index === activeIndex;

            return (
              <motion.button
                key={testimonial.name}
                type="button"
                aria-expanded={expanded}
                aria-label={`${testimonial.name}, ${testimonial.role}`}
                onClick={() => select(index)}
                initial={false}
                animate={{
                  height: expanded ? heights.expanded : heights.collapsed,
                }}
                transition={spring}
                className="relative w-[min(82vw,24rem)] shrink-0 overflow-hidden rounded-2xl text-left outline-1 -outline-offset-1 outline-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:outline-white/10 dark:focus-visible:outline-white"
              >
                <img
                  src={testimonial.image}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/72 via-black/15 to-transparent" />
                <motion.div
                  initial={false}
                  animate={{ opacity: expanded ? 1 : 0 }}
                  transition={spring}
                  className="absolute inset-0 bg-black/35"
                />

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 lg:p-6">
                  <motion.p
                    aria-hidden={!expanded}
                    initial={false}
                    animate={{ opacity: expanded ? 1 : 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.22,
                            delay: expanded ? 0.32 : 0,
                            ease: [0.2, 0, 0, 1],
                          }
                    }
                    className={cn(
                      "relative mb-4 max-w-[28ch] pl-[0.6em] font-sans text-base/6 text-pretty text-white sm:mb-5 sm:text-xl/8 lg:text-2xl/9",
                      "before:absolute before:inline before:-translate-x-full before:content-['\\201C'] after:inline after:content-['\\201D']",
                      expanded ? null : "pointer-events-none",
                    )}
                  >
                    {testimonial.quote}
                  </motion.p>
                  <footer>
                    <p className="text-sm/5 font-medium text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-[0.8125rem]/5 text-white/75">
                      {testimonial.role}
                    </p>
                  </footer>
                </div>
              </motion.button>
            );
          })}
          <div
            aria-hidden="true"
            className="w-[calc(100vw-min(82vw,24rem))] shrink-0"
          />
        </motion.div>
      </div>
    </section>
  );
}
