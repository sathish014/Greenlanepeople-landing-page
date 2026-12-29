"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const Globe = dynamic(() => import("./Globe"), { ssr: false });
const AICore = dynamic(() => import("./AICore"), { ssr: false });

let glCache: boolean | null = null;
function webglOK() {
  // Decorative only: skip WebGL on phones and small tablets, where it costs the most while scrolling.
  if (window.innerWidth < 768) return false;
  if (glCache === null) {
    try {
      const c = document.createElement("canvas");
      glCache = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      glCache = false;
    }
  }
  return glCache;
}
const noop = () => () => {};

/** Mounts a WebGL scene only when it nears the viewport, and pauses it when off-screen. */
export default function Lazy3D({ kind, className = "", fallback, label = "" }: { kind: "globe" | "core"; className?: string; fallback?: React.ReactNode; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const ok = useSyncExternalStore(noop, webglOK, () => true);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    if (!ok) return;
    const el = ref.current!;
    // Load three.js while the browser is idle, not in the middle of a scroll frame.
    let idle = 0;
    const mount = () => {
      if (idle) return;
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => setMounted(true), { timeout: 1500 } as IdleRequestOptions) as number;
    };
    const near = new IntersectionObserver(([e]) => e.isIntersecting && mount(), { rootMargin: "800px 0px" });
    const vis = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    near.observe(el);
    vis.observe(el);
    return () => {
      near.disconnect();
      vis.disconnect();
    };
  }, [ok]);

  return (
    <div ref={ref} className={className} aria-hidden={kind === "core" || !label ? true : undefined}>
      {!ok ? fallback : mounted && (kind === "globe" ? <Globe active={active} reduce={reduce} label={label} /> : <AICore active={active} reduce={reduce} />)}
    </div>
  );
}
