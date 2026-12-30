"use client";

import { useEffect } from "react";

/* Desktop only (≥1024px): the card descriptions of a section (all elements with the same data-eq value)
   get the same number of lines, so the cards look alike and the space under the text is the same.
   The text size never changes: a description that is shorter than the longest one is given a slightly
   narrower measure until it wraps to the same number of lines, with even (balanced) line lengths.
   Phones and tablets are left alone. */

const DESKTOP = 1024;

function lineCount(el: HTMLElement) {
  const lh = parseFloat(getComputedStyle(el).lineHeight);
  return Math.round(el.getBoundingClientRect().height / lh);
}

function equalize() {
  const all = [...document.querySelectorAll<HTMLElement>("[data-eq]")];
  for (const el of all) {
    el.style.maxWidth = "";
    el.style.textWrap = "";
  }
  if (window.innerWidth < DESKTOP) return;

  const groups = new Map<string, HTMLElement[]>();
  for (const el of all) {
    if (!el.getClientRects().length) continue; // hidden (e.g. a page kept in the background)
    const key = el.dataset.eq!;
    groups.set(key, [...(groups.get(key) ?? []), el]);
  }

  for (const els of groups.values()) {
    for (const el of els) el.style.textWrap = "balance";
    const target = Math.max(...els.map(lineCount));
    for (const el of els) {
      if (lineCount(el) >= target) continue;
      const full = el.getBoundingClientRect().width;
      // Widest measure that still gives `target` lines (binary search, whole pixels).
      let lo = Math.round(full * 0.4);
      let hi = Math.round(full);
      el.style.maxWidth = lo + "px";
      if (lineCount(el) < target) continue; // too short a text to reach the target at any sensible width
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        el.style.maxWidth = mid + "px";
        if (lineCount(el) >= target) lo = mid;
        else hi = mid;
      }
      el.style.maxWidth = lo + "px";
    }
  }
}

export default function EqualLines() {
  useEffect(() => {
    let frame = 0;
    let timer = 0;
    let width = window.innerWidth;
    const run = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame = requestAnimationFrame(equalize);
      timer = window.setTimeout(equalize, 150); // background tabs pause frames
    };
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      run();
    };
    run();
    window.addEventListener("resize", onResize);
    document.fonts?.addEventListener("loadingdone", run);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      document.fonts?.removeEventListener("loadingdone", run);
    };
  }, []);
  return null;
}
