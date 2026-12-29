"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Icon } from "./ui";
import type { Dict } from "@/lib/i18n";

const KEY = "gl_consent";

export default function Consent({ t }: { t: Dict["consent"] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    // Nothing non-essential loads before consent, so the banner waits for the first scroll:
    // the whole hero (copy, CTAs, trust strip, product scene) stays clear on the first screen.
    const show = () => setOpen(true);
    const onScroll = () => {
      if (window.scrollY > 40) {
        show();
        window.removeEventListener("scroll", onScroll);
      }
    };
    if (!stored) window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("gl:open-consent", show);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("gl:open-consent", show);
    };
  }, []);

  // Tell the rest of the page (the back-to-top button) whether the banner covers the bottom corner.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("gl:consent-open", { detail: open }));
  }, [open]);

  const choose = (v: "yes" | "no") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setOpen(false);
    // Analytics would load here only when v === "yes".
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "130%" }}
          animate={{ y: 0 }}
          exit={{ y: "130%" }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed left-3 right-3 bottom-3 sm:left-auto sm:right-5 sm:bottom-5 z-50 sm:w-[min(36rem,calc(100vw-2.5rem))] rounded-2xl bg-white border border-line shadow-[0_20px_60px_-20px_rgba(11,37,64,.45)] p-3.5 sm:p-6"
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
        >
          <div className="flex gap-4">
            <span className="hidden sm:flex w-11 h-11 rounded-xl bg-green-tint text-green-ink items-center justify-center shrink-0">
              <Icon name="cookie" />
            </span>
            <div className="flex flex-col gap-3 sm:gap-4">
              <p id="consent-title" className="text-[12.5px] sm:text-sm leading-snug sm:leading-normal text-navy">
                <strong>{t.title}</strong> {t.body}
                <span className="hidden sm:inline"> {t.more}</span>
              </p>
              <div className="flex gap-2 sm:gap-3">
                <button type="button" onClick={() => choose("yes")} className="flex-1 sm:flex-none rounded-xl bg-navy text-white btn-sm px-3 sm:px-5 font-bold hover:bg-green-ink transition-colors">
                  {t.accept}<span className="hidden sm:inline"> {t.acceptMore}</span>
                </button>
                <button type="button" onClick={() => choose("no")} className="flex-1 sm:flex-none rounded-xl bg-navy text-white btn-sm px-3 sm:px-5 font-bold hover:bg-green-ink transition-colors">
                  {t.reject}<span className="hidden sm:inline"> {t.rejectMore}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
