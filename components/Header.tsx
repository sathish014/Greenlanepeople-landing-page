"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import { Icon } from "./ui";
import { Magnetic } from "./motion";

export const openTab = (i: number) => window.dispatchEvent(new CustomEvent("gl:open-tab", { detail: i }));

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      setShowTop(window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["platform", "capabilities", "who", "trust", "faq"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });


    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navClick = (tab?: number) => () => {
    setOpen(false);
    if (tab !== undefined) openTab(tab);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:text-white focus:px-4 focus:py-2">
        Skip to main content
      </a>
      <motion.div
        className="fixed top-0 inset-x-0 h-1 z-[60] origin-left bg-gradient-to-r from-green via-teal to-purple"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <a
        href="#top"
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center shadow-xl hover:bg-green-ink transition-all duration-300 ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
        tabIndex={showTop ? 0 : -1}
      >
        <Icon name="arrow_upward" />
      </a>

      <header id="top" className={`hdr fixed top-0 inset-x-0 z-40 ${scrolled ? "scrolled" : ""}`}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div
            className="enter-drop glass rounded-2xl pl-5 pr-2 py-2 flex items-center justify-between gap-4 shadow-[0_10px_40px_-15px_rgba(11,37,64,.25)]"
          >
            <a href="#top" className="flex flex-col leading-none shrink-0" aria-label="GreenLane AI home">
              <span className="text-xl font-extrabold tracking-tight text-navy">
                GreenLane <span className="text-green-ink">AI</span>
              </span>
              <span className="text-[11px] font-semibold text-slate mt-1">Powered by DigiMabble</span>
            </a>
            <nav aria-label="Primary" className="spy hidden lg:flex items-center gap-0.5 text-sm font-semibold text-navy/80">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={navClick(n.openTab)}
                  className={`px-3 py-2 rounded-xl hover:bg-mint hover:text-green-ink transition ${active === n.href ? "active" : ""}`}
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Magnetic
                href="#demo"
                className="magnetic btn-shine hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-green-ink text-white btn-sm font-bold hover:bg-[#0B6A4A] transition-colors shadow-lg shadow-green/30"
              >
                Book a Live Demo <Icon name="arrow_forward" className="text-base" />
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="lg:hidden w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <Icon name={open ? "close" : "menu"} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="lg:hidden rounded-2xl mt-2 p-2 shadow-xl origin-top bg-white/95 backdrop-blur-xl border border-line"
              >
                <nav aria-label="Mobile" className="flex flex-col text-base font-semibold text-navy">
                  {NAV.map((n, i) => (
                    <motion.a
                      key={n.href}
                      href={n.href}
                      onClick={navClick(n.openTab)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                      className="px-4 py-3 rounded-xl hover:bg-mint"
                    >
                      {n.label}
                    </motion.a>
                  ))}
                  <a href="#demo" onClick={navClick()} className="mt-1 btn-md flex items-center justify-center rounded-xl bg-green-ink text-white font-bold">
                    Book a Live Demo
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
