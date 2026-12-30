"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { Icon, Illustrative, WindowBar } from "./ui";
import { Reveal } from "./motion";
import SectionHead from "./SectionHead";

type T = Dict["caps"];

const TABS: [string, string][] = [
  ["call", "text-green-ink"],
  ["chat", "text-green-ink"],
  ["calendar_month", "text-green-ink"],
  ["smart_toy", "text-purple"],
  ["sync_alt", "text-green-ink"],
];

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="rounded-3xl bg-white border border-line shadow-[0_30px_70px_-35px_rgba(11,37,64,.4)] overflow-hidden">{children}</div>
);

const Bubble = ({ me, children }: { me?: boolean; children: ReactNode }) => (
  <div
    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${me ? "self-start rounded-tl-md bg-[#EEF2F5] text-navy" : "self-end rounded-tr-md bg-purple-tint text-[#2B1F5C]"}`}
  >
    {children}
  </div>
);

const Row = ({ tag, cls, children }: { tag: string; cls: string; children: ReactNode }) => (
  <div className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
    <span className={`tag ${cls}`}>{tag}</span>
    <span className="text-navy">{children}</span>
  </div>
);

/** Illustrative product views, one per tab. */
function visual(i: number, t: T, illustrative: string): ReactNode {
  switch (i) {
    case 0:
      return (
        <Frame>
          <WindowBar
            title={t.voice.window}
            right={
              <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-green-ink whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-green pulse-dot" />
                {t.voice.recording}
              </span>
            }
          />
          <div className="p-5 sm:p-6 flex flex-col gap-3">
            <Bubble me>{t.voice.me}</Bubble>
            <Bubble>{t.voice.ai}</Bubble>
            <div className="grid gap-2 mt-1 text-sm">
              <Row tag={t.voice.rows[0][0]} cls="t-esc">{t.voice.rows[0][1]}</Row>
              <Row tag={t.voice.rows[1][0]} cls="t-data">{t.voice.rows[1][1]}</Row>
            </div>
          </div>
          {t.panels[0].note && <Illustrative text={t.panels[0].note} className="px-5 sm:px-6 pb-5 -mt-1.5 leading-relaxed items-start [&>.ms]:mt-px" />}
        </Frame>
      );
    case 1:
      return (
        <Frame>
          <WindowBar title={t.comm.window} />
          <div className="p-5 sm:p-6 flex flex-col gap-3">
            <Bubble me>{t.comm.me}</Bubble>
            <Bubble>{t.comm.ai}</Bubble>
            <div className="grid gap-2 mt-1 text-sm">
              <Row tag={t.comm.rows[0][0]} cls="t-ok">{t.comm.rows[0][1]}</Row>
              <Row tag={t.comm.rows[1][0]} cls="t-ai">{t.comm.rows[1][1]}</Row>
            </div>
          </div>
          <Illustrative text={illustrative} />
        </Frame>
      );
    case 2:
      return (
        <Frame>
          <WindowBar title={t.appt.window} />
          <ol className="p-5 sm:p-6 relative flex flex-col gap-2.5 text-sm">
            {["t-ai", "t-data", "t-ok", "t-ok", "t-esc"].map((c, k) => (
              <motion.li
                key={k}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + k * 0.08 }}
                className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5"
              >
                <span className={`tag ${c} w-7 justify-center`}>{k + 1}</span>
                <span className="text-navy">{t.appt.rows[k]}</span>
              </motion.li>
            ))}
          </ol>
          <Illustrative text={illustrative} />
        </Frame>
      );
    case 3:
      return (
        <Frame>
          <WindowBar title={t.agents.window} />
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[420px]">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-slate">
                  {t.agents.cols.map((c) => (
                    <th key={c} className="px-5 py-3 font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-navy">
                {t.agents.rows.map(([a, u], k) => {
                  const ok = k < 2;
                  return (
                    <tr key={k} className="border-t border-line">
                      <td className="px-5 py-3.5 font-semibold">{a}</td>
                      <td className="px-5 py-3.5"><span className={`tag ${ok ? "t-ok" : "t-esc"}`}>{ok ? t.agents.allowed : t.agents.never}</span></td>
                      <td className="px-5 py-3.5">{u}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Illustrative text={illustrative} className="px-6 py-4" />
        </Frame>
      );
    default:
      return (
        <Frame>
          <WindowBar title={t.integ.window} />
          <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 sm:gap-2.5 min-w-0">
              {["call", "chat", "language"].map((i, k) => (
                <span key={i} className="rounded-xl bg-green-tint border border-green/30 px-2 sm:px-3 py-2.5 text-[11px] sm:text-sm font-bold text-navy flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-2 leading-tight">
                  <Icon name={i} className="text-green-ink text-base" />
                  {t.integ.left[k]}
                </span>
              ))}
            </div>
            <div className="relative w-full sm:w-36 rounded-2xl bg-navy text-white p-3 sm:p-4 text-center flex flex-col gap-1.5 shadow-xl">
              <span className="absolute left-1/2 -top-3 h-3 w-0.5 sm:h-0.5 sm:w-5 sm:-left-5 sm:top-1/2 bg-purple/70" />
              <span className="absolute left-1/2 -bottom-3 h-3 w-0.5 sm:h-0.5 sm:w-5 sm:left-auto sm:-right-5 sm:top-1/2 bg-purple/70" />
              <span className="text-xs sm:text-sm font-extrabold">GreenLane AI</span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#B7A7F0]">{t.integ.center[0]}</span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-green-glow">{t.integ.center[1]}</span>
            </div>
            <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 sm:gap-2.5 min-w-0">
              {["event", "folder_shared", "contacts"].map((i, k) => (
                <span key={i} className="rounded-xl bg-teal-tint border border-teal/30 px-2 sm:px-3 py-2.5 text-[11px] sm:text-sm font-bold text-navy flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-2 leading-tight">
                  <Icon name={i} className="text-teal-ink text-base" />
                  {t.integ.right[k]}
                </span>
              ))}
            </div>
          </div>
          <p className="px-6 pb-4 text-[11px] text-slate">{t.integ.footnote}</p>
        </Frame>
      );
  }
}

export default function Capabilities({ t, illustrative }: { t: T; illustrative: string }) {
  const [tab, setTab] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<number>).detail);
    window.addEventListener("gl:open-tab", on);
    const raf = window.location.hash === "#integrations" ? requestAnimationFrame(() => setTab(4)) : 0;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("gl:open-tab", on);
    };
  }, []);

  // keep the selected tab visible in the horizontally scrolling tab bar (mobile)
  useEffect(() => {
    const b = btns.current[tab], bar = b?.parentElement;
    if (b && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
    }
  }, [tab]);

  const onKey = (i: number) => (e: KeyboardEvent) => {
    const n = { ArrowRight: (i + 1) % TABS.length, ArrowLeft: (i - 1 + TABS.length) % TABS.length, Home: 0, End: TABS.length - 1 }[e.key];
    if (n !== undefined) {
      e.preventDefault();
      setTab(n);
      btns.current[n]?.focus();
    }
  };

  const p = t.panels[tab];

  return (
    <section id="capabilities" className="relative overflow-hidden isolate pt-12 pb-12 lg:pt-16 lg:pb-16 scroll-mt-20 lg:scroll-mt-24">
      {/* Background: mint-to-white blend from the section above, a soft spotlight, dotted grid
          and floating capability "tiles" outlined around the heading */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-mint to-white" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1100px] h-[620px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.10), transparent)" }} />
        <div className="absolute -left-32 top-1/3 w-[460px] h-[460px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.10), transparent)" }} />
        <div className="absolute -right-32 top-1/4 w-[460px] h-[460px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.10), transparent)" }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(rgba(14,127,89,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(14,127,89,.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 60% 45% at 50% 18%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 45% at 50% 18%, #000 20%, transparent 75%)",
          }}
        />
        <svg className="hidden lg:block absolute left-1/2 top-6 -translate-x-1/2 w-[1150px] h-[420px]" viewBox="0 0 1150 420" fill="none">
          <g stroke="rgba(14,127,89,.14)" strokeWidth="1.2">
            <rect x="250" y="30" width="64" height="64" rx="16" transform="rotate(-10 282 62)" />
            <rect x="840" y="40" width="56" height="56" rx="14" transform="rotate(12 868 68)" />
            <rect x="200" y="300" width="44" height="44" rx="12" transform="rotate(8 222 322)" />
            <rect x="910" y="290" width="48" height="48" rx="12" transform="rotate(-8 934 314)" />
          </g>
          <g stroke="rgba(118,84,214,.12)" strokeDasharray="3 7">
            <path d="M282 94 C 300 180, 230 240, 222 300" />
            <path d="M868 96 C 850 180, 930 230, 934 290" />
          </g>
          <g fill="rgba(32,183,176,.35)"><circle cx="575" cy="14" r="3" /><circle cx="400" cy="380" r="2.5" /><circle cx="760" cy="390" r="2.5" /></g>
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHead
          eyebrow={t.eyebrow}
          icon="widgets"
          h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
          p={t.p}
          art={["record_voice_over", "widgets", "integration_instructions", "insights"]}
        />

        <span id="integrations" className="block relative -top-28 lg:-top-32" aria-hidden="true" />
        <Reveal>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 lg:[justify-content:safe_center]" role="tablist" aria-label={t.tabsLabel}>
            {TABS.map(([i, c], k) => (
              <button
                key={i}
                ref={(el) => { btns.current[k] = el; }}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-controls={`panel-${k}`}
                aria-selected={tab === k}
                tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)}
                onKeyDown={onKey(k)}
                className="tab-btn shrink-0 inline-flex items-center gap-2 rounded-xl border border-line bg-white min-h-[44px] px-4 text-sm font-bold text-navy transition hover:border-navy"
              >
                <Icon name={i} className={c} />
                {t.tabs[k]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 rounded-[2rem] bg-mint border border-line p-4 sm:p-8 lg:p-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              id={`panel-${tab}`}
              aria-labelledby={`tab-${tab}`}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 flex flex-col gap-4 px-1 sm:px-0">
                <h3 className="text-2xl lg:text-3xl font-extrabold text-navy">{p.title}</h3>
                <p className="text-base text-slate leading-relaxed">{p.desc}</p>
                <ul className="flex flex-col gap-3 text-[15px] font-semibold text-navy">
                  {p.points.map((pt, i) => (
                    <motion.li key={pt} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }} className="flex items-center gap-2.5">
                      <Icon name="check_circle" fill className={tab === 3 ? "text-purple" : "text-green-ink"} />
                      {pt}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <motion.div
                className="lg:col-span-7 min-w-0"
                initial={{ rotateY: -8, rotateX: 4, opacity: 0 }}
                animate={{ rotateY: 0, rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ transformPerspective: 1200 }}
              >
                {visual(tab, t, illustrative)}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
