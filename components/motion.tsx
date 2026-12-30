"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, type HTMLMotionProps } from "motion/react";
import { Fragment, useLayoutEffect, useRef, type CSSProperties, type ElementType, type MouseEvent, type ReactNode } from "react";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const TAGS = {
  div: motion.div,
  article: motion.article,
  p: motion.p,
  span: motion.span,
  ul: motion.ul,
  a: motion.a,
  figure: motion.figure,
  header: motion.header,
} as const;
type Tag = keyof typeof TAGS;

type RevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  as?: Tag;
  d?: number;
  tilt?: boolean;
  children?: ReactNode;
  href?: string;
};

/** Fade-up on scroll into view, with optional 3D mouse tilt (desktop only). */
export function Reveal({ as = "div", d = 0, tilt = false, children, style, onMouseMove, onMouseLeave, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const Comp = TAGS[as] as ElementType;

  const move = (e: MouseEvent<HTMLElement>) => {
    if (tilt && !reduce) {
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      rx.set((0.5 - y) * 8);
      ry.set((x - 0.5) * 10);
    }
    onMouseMove?.(e as never);
  };
  const leave = (e: MouseEvent<HTMLElement>) => {
    rx.set(0);
    ry.set(0);
    onMouseLeave?.(e as never);
  };

  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px", amount: 0.12 }}
      transition={{ duration: 0.9, ease: EASE, delay: d * 0.08 }}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: "preserve-3d", ...style } : style}
      onMouseMove={move}
      onMouseLeave={leave}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export type Part = string | { t: string; c: string };

/* Section headings keep each part (black / green) on exactly one line at every screen size.
   All fitted headings on the page share one size (the smallest any of them needs, but never below 90%
   of the normal size), so they look alike; a heading that needs less than that shrinks a little more on
   its own. Never grows the font; below 14px it gives up and wraps evenly instead. */
const fitted = new Set<HTMLElement>();
let fitFrame = 0;
let fitWidth = 0;
let fitTimer = 0;

/* Batches refits to the next frame; the timer is a fallback for background tabs, where frames are paused. */
function refitAll() {
  cancelAnimationFrame(fitFrame);
  clearTimeout(fitTimer);
  fitFrame = requestAnimationFrame(refitNow);
  fitTimer = window.setTimeout(refitNow, 100);
}

function refitNow() {
  cancelAnimationFrame(fitFrame);
  clearTimeout(fitTimer);
  const els = [...fitted];
  for (const el of els) {
    el.style.fontSize = "";
    el.style.textWrap = "";
  }
  const data = els.map((el) => {
    const base = parseFloat(getComputedStyle(el).fontSize);
    el.style.whiteSpace = "nowrap";
    const need = el.scrollWidth;
    // The parent has a fixed width; the heading itself may shrink-wrap its (unwrapped) content.
    const have = el.parentElement?.clientWidth ?? el.clientWidth;
    el.style.whiteSpace = "";
    return { el, base, fit: need <= have ? base : Math.floor(((base * have) / need) * 0.98 * 10) / 10 };
  });
  // Share a size within headings of the same normal size (e.g. not the large ones with the smaller card ones).
  const shared = new Map<number, number>();
  for (const d of data) shared.set(d.base, Math.min(shared.get(d.base) ?? d.base, Math.max(d.fit, d.base * 0.9)));
  for (const d of data) {
    const size = Math.min(d.fit, shared.get(d.base)!);
    if (size < 14) d.el.style.textWrap = "balance";
    else if (size < d.base) d.el.style.fontSize = size + "px";
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("resize", () => {
    if (window.innerWidth === fitWidth) return;
    fitWidth = window.innerWidth;
    refitAll();
  });
  // Web fonts can finish loading after the first fit (text gets wider): fit again whenever a font load ends.
  document.fonts?.addEventListener("loadingdone", refitAll);
  window.addEventListener("load", refitAll);
}

function useFitLines(on: boolean) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    fitWidth = window.innerWidth;
    fitted.add(el);
    refitAll();
    document.fonts?.ready.then(refitAll);
    return () => {
      fitted.delete(el);
      el.style.fontSize = "";
      refitAll();
    };
  }, [on]);
  return ref;
}

/** Headline that reveals word by word with a 3D flip-up. */
export function SplitHeading({
  parts,
  as = "h2",
  className = "",
  css = false,
  breaks = [],
  fit,
  flowOnPhones = false,
  style,
}: {
  parts: Part[];
  as?: "h1" | "h2";
  className?: string;
  css?: boolean;
  /** indexes of parts that end a line (a <br> follows their last word) */
  breaks?: number[];
  /** Keep every part on one line by scaling the font down (default: on for headings with breaks). */
  fit?: boolean;
  /** Phones: ignore the line breaks and let the heading run on like a paragraph (breaks apply from 640px). */
  flowOnPhones?: boolean;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  // Two-line section headings fit by default; the hero (css variant) has its own sizing.
  const fitRef = useFitLines(fit ?? (!css && breaks.length > 0));
  const H = as === "h1" ? motion.h1 : motion.h2;
  let i = 0;
  const words = parts.flatMap((p, pi) => {
    const text = typeof p === "string" ? p : p.t;
    const cls = typeof p === "string" ? "" : p.c;
    const ws = text.split(/\s+/).filter(Boolean);
    return ws.map((w, wi) => ({ w, cls, k: i++, br: wi === ws.length - 1 && breaks.includes(pi) }));
  });
  const label = parts.map((p) => (typeof p === "string" ? p : p.t)).join(" ");
  type Word = (typeof words)[number];
  /* Each line (the words up to a break) is its own block, so a line that still has to wrap on a
     narrow screen is balanced on its own and never leaves a single word behind. */
  const lines = (render: (word: Word) => ReactNode) => {
    const spaced = (ws: Word[]) =>
      ws.map((word, j) => (
        <Fragment key={word.k}>
          {render(word)}
          {j < ws.length - 1 ? " " : null}
        </Fragment>
      ));
    if (!breaks.length) return spaced(words);
    const groups: Word[][] = [[]];
    for (const word of words) {
      groups[groups.length - 1].push(word);
      if (word.br) groups.push([]);
    }
    return groups
      .filter((g) => g.length)
      .map((g, gi, all) => (
        <Fragment key={g[0].k}>
          <span className={flowOnPhones ? "sm:block" : "block"}>{spaced(g)}</span>
          {flowOnPhones && gi < all.length - 1 ? " " : null}
        </Fragment>
      ));
  };
  if (css) {
    // CSS-only variant for above-the-fold headings (visible even before hydration)
    const Tag = as;
    return (
      <Tag className={className} aria-label={label} style={{ perspective: 800, ...style }}>
        {lines(({ w, cls, k }) => (
          <span aria-hidden="true" className={`enter-word ${cls}`} style={{ ["--i" as string]: k }}>{w}</span>
        ))}
      </Tag>
    );
  }
  return (
    <H
      ref={fitRef}
      className={className}
      aria-label={label}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      style={{ perspective: 800, ...style }}
    >
      {lines(({ w, cls, k }) => (
          <motion.span
            aria-hidden="true"
            className={`inline-block ${cls}`}
            style={{ transformOrigin: "bottom" }}
            variants={{
              hidden: { opacity: 0, y: "0.55em", rotateX: -40 },
              show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: EASE, delay: k * 0.05 } },
            }}
          >
            {w}
          </motion.span>
      ))}
    </H>
  );
}

/** Button/link that leans toward the cursor. */
export function Magnetic({ children, className = "", href, onClick, ...rest }: HTMLMotionProps<"a">) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 16 });
  const y = useSpring(0, { stiffness: 260, damping: 16 });
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={className}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.15);
        y.set((e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
