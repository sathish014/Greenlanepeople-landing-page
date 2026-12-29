"use client";

import { useEffect } from "react";

/**
 * Keeps scrolling smooth on a page full of looping decoration: every section that is
 * off-screen gets data-off, which pauses its CSS animations and SVG (SMIL) animations.
 * They resume, from where they were, as soon as the section comes back into view.
 */
export default function PerfGuard() {
  useEffect(() => {
    const blocks = [...document.querySelectorAll<HTMLElement>("main section, footer")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          const off = !e.isIntersecting;
          if (off) el.setAttribute("data-off", "");
          else el.removeAttribute("data-off");
          el.querySelectorAll("svg").forEach((svg) => {
            // Only top-level SVGs own a timeline.
            if (svg.ownerSVGElement) return;
            if (off) svg.pauseAnimations();
            else svg.unpauseAnimations();
          });
        }
      },
      { rootMargin: "200px 0px" },
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  return (
    <style>{`[data-off] *, [data-off] *::before, [data-off] *::after { animation-play-state: paused !important; }`}</style>
  );
}
