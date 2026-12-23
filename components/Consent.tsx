"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Icon } from "./ui";

const KEY = "gl_consent";

export default function Consent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    const t = stored ? undefined : setTimeout(() => setOpen(true), 1200);
    const on = () => setOpen(true);
    window.addEventListener("gl:open-consent", on);
    return () => {
      clearTimeout(t);
      window.removeEventListener("gl:open-consent", on);
    };
  }, []);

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
          className="fixed left-3 right-3 bottom-3 sm:left-4 sm:right-4 sm:bottom-4 z-50 mx-auto max-w-2xl rounded-2xl bg-white border border-line shadow-[0_20px_60px_-20px_rgba(11,37,64,.45)] p-4 sm:p-6"
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
        >
          <div className="flex gap-4">
            <span className="hidden sm:flex w-11 h-11 rounded-xl bg-green-tint text-green-ink items-center justify-center shrink-0">
              <Icon name="cookie" />
            </span>
            <div className="flex flex-col gap-3 sm:gap-4">
              <p id="consent-title" className="text-[13px] sm:text-sm leading-snug sm:leading-normal text-navy">
                <strong>Your privacy.</strong> We use only essential storage to run this site. With your permission we also use privacy-conscious analytics to improve it.
                <span className="hidden sm:inline"> You can change your choice any time under “Cookie settings”.</span>
              </p>
              <div className="flex gap-2 sm:gap-3">
                <button type="button" onClick={() => choose("yes")} className="flex-1 sm:flex-none rounded-xl bg-navy text-white btn-sm px-3 sm:px-5 font-bold hover:bg-green-ink transition-colors">
                  Accept<span className="hidden sm:inline"> analytics</span>
                </button>
                <button type="button" onClick={() => choose("no")} className="flex-1 sm:flex-none rounded-xl bg-navy text-white btn-sm px-3 sm:px-5 font-bold hover:bg-green-ink transition-colors">
                  Reject<span className="hidden sm:inline"> non-essential</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
