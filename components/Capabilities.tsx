"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { Eyebrow, Icon, Illustrative, WindowBar } from "./ui";
import { Reveal, SplitHeading } from "./motion";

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
    <section id="capabilities" className="py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="widgets">{t.eyebrow}</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h[0], { t: t.h[1], c: "text-green-ink" }]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">{t.p}</Reveal>
        </header>

        <span id="integrations" className="block relative -top-28 lg:-top-32" aria-hidden="true" />
        <Reveal>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0" role="tablist" aria-label={t.tabsLabel}>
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
                <p className="text-slate">{p.desc}</p>
                <ul className="flex flex-col gap-2.5 text-sm font-semibold text-navy">
                  {p.points.map((pt, i) => (
                    <motion.li key={pt} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }} className="flex items-center gap-2.5">
                      <Icon name="check_circle" fill className={tab === 3 ? "text-purple" : "text-green-ink"} />
                      {pt}
                    </motion.li>
                  ))}
                </ul>
                {p.note && <p className="text-xs text-slate">{p.note}</p>}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {["notifications_active", "account_tree"].map((i, k) => (
            <Reveal as="article" tilt d={k} key={i} className="tilt hover-ring ring-grad rounded-3xl bg-white border border-line p-6 flex gap-4">
              <span className="pop w-12 h-12 rounded-2xl bg-green-tint text-green-ink flex items-center justify-center shrink-0">
                <Icon name={i} className="text-2xl" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{t.lower[k][0]}</h3>
                <p className="text-sm text-slate leading-relaxed mt-1">{t.lower[k][1]}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2 text-xs text-slate">
          <Icon name="info" className="text-sm" />
          {t.demoNote}
        </p>
      </div>
    </section>
  );
}
