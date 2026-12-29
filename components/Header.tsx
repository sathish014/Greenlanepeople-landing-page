"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type MouseEvent } from "react";
import { NAV } from "@/lib/content";
import { LANG_COOKIE, LOCALES, type Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n";
import { Icon, Logo } from "./ui";
import { Flag } from "./Flags";
import { Magnetic } from "./motion";

export const openTab = (i: number) => window.dispatchEvent(new CustomEvent("gl:open-tab", { detail: i }));

/** Remember the choice so "/" opens this language next time (read by proxy.ts). */
function saveLang(code: Locale) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax${secure}`;
}

const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 20 20" className={`w-4 h-4 text-slate transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true">
    <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Language picker: switches to /<locale>, keeps the scroll position and remembers the choice. */
function LangPicker({ lang, label, className = "", up = false }: { lang: Locale; label: string; className?: string; up?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const current = LOCALES.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code: Locale) => {
    setOpen(false);
    saveLang(code);
    if (code !== lang) start(() => router.push(`/${code}`, { scroll: false }));
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        className={`inline-flex items-center gap-2 h-11 rounded-xl border border-green-ink/25 bg-green-tint pl-3.5 pr-3 xl:pl-3 xl:pr-2 text-sm font-bold text-green-ink shadow-[0_4px_14px_-8px_rgba(14,127,89,.45)] hover:border-green-ink/60 transition ${pending ? "opacity-60" : ""}`}
      >
        <Flag code={lang} className="w-[22px] h-[15px]" />
        <span className="uppercase">{lang}</span>
        <Chevron open={open} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className={`absolute w-52 ${up ? "left-0 bottom-full mb-2 origin-bottom-left" : "right-0 top-full mt-2 origin-top-right"} rounded-3xl bg-white border border-line p-2 shadow-[0_24px_60px_-20px_rgba(11,37,64,.35)] z-10`}
          >
            {LOCALES.map((l) => {
              const on = l.code === lang;
              return (
                <li key={l.code} role="option" aria-selected={on}>
                  <button
                    type="button"
                    lang={l.code}
                    onClick={() => choose(l.code)}
                    className={`w-full flex items-center gap-3.5 rounded-2xl px-4 py-3 text-[15px] transition-colors ${
                      on ? "bg-[#D8F5E6] text-green-ink font-bold" : "text-[#3C4B5C] font-semibold hover:bg-mint"
                    }`}
                  >
                    <Flag code={l.code} className="w-[26px] h-[18px] shrink-0" />
                    {l.label}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header({ t, lang }: { t: Dict["nav"]; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setConsentOpen(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener("gl:consent-open", on);
    return () => window.removeEventListener("gl:consent-open", on);
  }, []);
  const topVisible = showTop && !consentOpen;
  // The header is position: fixed, so "#top" alone does not scroll reliably: scroll the window itself.
  const toTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname + window.location.search);
    (document.getElementById("main") ?? document.body).focus({ preventScroll: true });
  };
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowTop(window.scrollY > window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.flatMap((n) => n.spy).forEach((id) => {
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

  const isActive = (spy: readonly string[]) => spy.includes(active);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:text-white focus:px-4 focus:py-2">
        {t.skip}
      </a>
      <motion.div
        className="fixed top-0 inset-x-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-green via-teal to-purple"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <a
        href="#top"
        onClick={toTop}
        aria-label={t.backToTop}
        aria-hidden={!topVisible}
        className={`fixed right-4 bottom-4 sm:right-5 sm:bottom-5 z-40 w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center shadow-xl ring-2 ring-white/70 hover:bg-green-ink active:scale-95 transition-all duration-300 ${topVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
        tabIndex={topVisible ? 0 : -1}
      >
        <Icon name="arrow_upward" />
      </a>

      <header id="top" className={`hdr enter-drop fixed top-0 inset-x-0 z-40 ${scrolled ? "scrolled" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[76px] lg:h-[88px] flex items-center justify-between gap-4">
          <a href="#top" onClick={() => setOpen(false)} className="shrink-0" aria-label={t.homeLabel}>
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden xl:flex flex-1 min-w-0 items-center justify-evenly">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                aria-current={isActive(n.spy) ? "location" : undefined}
                className={`nav-link relative whitespace-nowrap px-2 py-2 text-[15px] font-semibold transition-colors ${
                  isActive(n.spy) ? "text-green-ink" : "text-[#3C4B5C] hover:text-green-ink"
                }`}
              >
                {t[n.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LangPicker lang={lang} label={t.language} className="hidden md:block" />
            <Magnetic
              href="#book-demo"
              className="magnetic btn-shine group hidden sm:inline-flex items-center gap-2 whitespace-nowrap h-12 rounded-xl bg-green-ink px-5 text-[15px] font-bold text-white shadow-lg shadow-green/30 hover:bg-green-deep transition-colors"
            >
              {t.cta}
              <Icon name="arrow_forward" className="text-lg group-hover:translate-x-0.5 transition-transform" />
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="xl:hidden w-11 h-11 rounded-full border border-line bg-white text-navy flex items-center justify-center"
              aria-label={open ? t.closeMenu : t.openMenu}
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
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-y-auto max-h-[calc(100dvh-76px)] bg-white border-t border-line"
            >
              <nav aria-label="Mobile" className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col text-base font-semibold">
                {NAV.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                    className={`px-3 py-2.5 rounded-xl hover:bg-mint ${isActive(n.spy) ? "text-green-ink bg-mint" : "text-[#3C4B5C]"}`}
                  >
                    {t[n.key]}
                  </motion.a>
                ))}
                <div className="mt-3 pt-3 border-t border-line flex items-center gap-3">
                  <LangPicker up lang={lang} label={t.language} className="md:hidden" />
                  <a
                    href="#book-demo"
                    onClick={() => setOpen(false)}
                    className="flex-1 sm:hidden h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-green-ink font-bold text-white shadow-lg shadow-green/30 hover:bg-green-deep transition-colors"
                  >
                    {t.cta}
                    <Icon name="arrow_forward" className="text-lg" />
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
