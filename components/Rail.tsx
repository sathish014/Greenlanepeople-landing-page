"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Icon } from "./ui";

/**
 * Below the `sm` breakpoint the children become a swipeable, snapping card rail
 * (each card peeks the next one) with a counter, a progress track and tappable dots.
 * From `sm` up the wrapper disappears (`display: contents`) and `className` lays the cards out as before.
 */
export function Rail({
  children,
  className = "",
  dark = false,
  label,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);
  const reduce = useReducedMotion();
  const barRef = useRef<HTMLDivElement>(null);
  // The bar is display:none from sm up, so this is only true on phones with the rail on screen.
  const seen = useInView(barRef);
  const still = reduce || !seen || active === count - 1;

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const items = [...el.children] as HTMLElement[];
    const x = el.scrollLeft;
    let best = 0;
    items.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - 16 - x) < Math.abs(items[best].offsetLeft - 16 - x)) best = i;
    });
    // At the far right edge the last card cannot snap to the start: treat it as active.
    if (x + el.clientWidth >= el.scrollWidth - 4) best = items.length - 1;
    setActive(best);
  };

  const go = (i: number) => {
    const el = ref.current;
    const c = el?.children[i] as HTMLElement | undefined;
    if (el && c) el.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" });
  };

  const muted = dark ? "text-white/60" : "text-slate";
  const track = dark ? "bg-white/15" : "bg-navy/10";

  return (
    <div className="sm:contents">
      <div
        ref={ref}
        onScroll={onScroll}
        role={label ? "region" : undefined}
        aria-label={label}
        className={`${className} max-sm:relative max-sm:flex max-sm:flex-row max-sm:items-stretch max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-4 max-sm:px-4 max-sm:scroll-px-4 max-sm:-my-4 max-sm:py-4 max-sm:gap-3 max-sm:overscroll-x-contain max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden max-sm:[&>*]:!w-[84%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:!h-auto max-sm:[&>*]:snap-start`}
      >
        {children}
      </div>
      {count > 1 && (
        <div ref={barRef} className="sm:hidden mt-4 flex items-center gap-3" aria-hidden="true">
          <span className={`text-xs font-extrabold tabular-nums ${dark ? "text-white" : "text-navy"}`}>
            {String(active + 1).padStart(2, "0")}
            <span className={`font-semibold ${muted}`}> / {String(count).padStart(2, "0")}</span>
          </span>
          <span className="flex-1 flex items-center gap-1.5">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "flex-[3] bg-gradient-to-r from-green to-teal" : `flex-1 ${track}`}`}
              />
            ))}
          </span>
          <motion.span
            className={`inline-flex ${muted}`}
            animate={still ? { x: 0, opacity: 0.4 } : { x: [0, -6, 0], opacity: 1 }}
            transition={{ duration: 1.6, repeat: still ? 0 : Infinity, ease: "easeInOut" }}
          >
            <Icon name="swipe_left" className="text-lg" />
          </motion.span>
        </div>
      )}
    </div>
  );
}
