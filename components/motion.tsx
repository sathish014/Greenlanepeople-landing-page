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

/**
 * All screen sizes: measure the heading with no wrapping and shrink the font just enough
 * that every line (each part ends with a <br>) fits the width. Never grows the font, and gives up
 * (balanced wrapping) if the result would be smaller than 17px.
 */
function useFitLines(on: boolean) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    const apply = () => {
      el.style.fontSize = "";
      el.style.whiteSpace = "";
      el.style.textWrap = "";
      const base = parseFloat(getComputedStyle(el).fontSize);
      el.style.whiteSpace = "nowrap";
      const need = el.scrollWidth;
      // The parent has a fixed width; the heading itself may shrink-wrap its (unwrapped) content.
      const have = el.parentElement?.clientWidth ?? el.clientWidth;
      if (need <= have) return;
      const size = Math.floor(((base * have) / need) * 0.98 * 10) / 10;
      if (size < 17) {
        // Too long for one line per part at a readable size: wrap, but keep the lines even.
        el.style.whiteSpace = "";
        el.style.textWrap = "balance";
        return;
      }
      el.style.fontSize = size + "px";
    };
    apply();
    // Re-fit only when the available width changes (our own font change alters the height, not the width).
    let lastW = el.parentElement?.clientWidth ?? 0;
    const ro = new ResizeObserver(() => {
      const w = el.parentElement?.clientWidth ?? 0;
      if (w !== lastW) {
        lastW = w;
        apply();
      }
    });
    ro.observe(el.parentElement ?? el);
    document.fonts?.ready.then(apply);
    return () => ro.disconnect();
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
  fit = false,
  style,
}: {
  parts: Part[];
  as?: "h1" | "h2";
  className?: string;
  css?: boolean;
  /** indexes of parts that end a line (a <br> follows their last word) */
  breaks?: number[];
  /** Keep every part on one line by scaling the font to the longest part (never above the normal size). */
  fit?: boolean;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const fitRef = useFitLines(fit);
  const H = as === "h1" ? motion.h1 : motion.h2;
  let i = 0;
  const words = parts.flatMap((p, pi) => {
    const text = typeof p === "string" ? p : p.t;
    const cls = typeof p === "string" ? "" : p.c;
    const ws = text.split(/\s+/).filter(Boolean);
    return ws.map((w, wi) => ({ w, cls, k: i++, br: wi === ws.length - 1 && breaks.includes(pi) }));
  });
  const label = parts.map((p) => (typeof p === "string" ? p : p.t)).join(" ");
  if (css) {
    // CSS-only variant for above-the-fold headings (visible even before hydration)
    const Tag = as;
    return (
      <Tag className={className} aria-label={label} style={{ perspective: 800, ...style }}>
        {words.map(({ w, cls, k, br }) => (
          <Fragment key={k}>
            <span aria-hidden="true" className={`enter-word ${cls}`} style={{ ["--i" as string]: k }}>{w}</span>
            {br ? <br /> : " "}
          </Fragment>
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
      {words.map(({ w, cls, k, br }) => (
        <Fragment key={k}>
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
          {br ? <br /> : " "}
        </Fragment>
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
