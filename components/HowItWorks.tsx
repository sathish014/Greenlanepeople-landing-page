"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { STEPS } from "@/lib/content";
import { Eyebrow, Icon } from "./ui";
import { Reveal, SplitHeading } from "./motion";

const C = 1571; // circumference of r=250

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const iv = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3200);
    return () => clearInterval(iv);
  }, [playing, inView, reduce, restartKey]);

  const pick = (i: number) => {
    setStep(i);
    setRestartKey((k) => k + 1);
  };
  const s = STEPS[step];

  return (
    <section ref={ref} id="how" className="bg-mint scroll-mt-20 relative overflow-hidden">
      <div className="absolute inset-0 dots-bg" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <Reveal as="span"><Eyebrow icon="route">How GreenLane works</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold text-navy" parts={["From Patient Request to", { t: "Coordinated Action", c: "text-green-ink" }]} />
          <Reveal as="p" className="text-base text-slate">A structured workflow connects communication with intelligent action.</Reveal>

          {/* Mobile/tablet progress bar (orbit is desktop-only) */}
          <div className="lg:hidden flex items-center gap-3" aria-hidden="true">
            <div className="flex-1 h-1.5 rounded-full bg-white overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-green to-teal rounded-full" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.6 }} />
            </div>
            <span className="text-[11px] font-bold tracking-widest text-slate">{String(step + 1).padStart(2, "0")} / 06</span>
          </div>

          <ol className="flex flex-col gap-1.5" role="tablist" aria-label="How it works steps">
            {STEPS.map(([, t, d], i) => (
              <li key={t}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={step === i}
                  onClick={() => pick(i)}
                  className="step-item w-full text-left rounded-2xl px-4 py-3 flex gap-4 items-start transition hover:bg-white/70"
                >
                  <span className="step-n w-9 h-9 rounded-xl bg-white border border-line text-navy text-xs font-extrabold flex items-center justify-center shrink-0 transition">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 pt-1.5">
                    <span className="block font-bold text-navy leading-tight">{t}</span>
                    <span className="step-d text-sm text-slate leading-relaxed">
                      <span className="min-h-0">{d}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <Reveal as="p" className="rounded-2xl bg-white border-l-4 border-green-ink px-5 py-4 text-sm font-semibold text-navy shadow-sm">
            AI handles defined operational tasks. Healthcare professionals remain responsible for clinical judgement and patient care.
          </Reveal>
        </div>

        <div className="lg:col-span-7 hidden lg:flex justify-center">
          <Reveal className="relative w-[600px] h-[600px]">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 640" aria-hidden="true">
              <circle cx="320" cy="320" r="250" fill="none" stroke="#D3E4DB" strokeWidth="2" />
              <motion.circle
                cx="320" cy="320" r="250" fill="none" stroke="url(#orbitg)" strokeWidth="4" strokeLinecap="round"
                transform="rotate(-90 320 320)" strokeDasharray={C}
                animate={{ strokeDashoffset: C * (1 - (step + 1) / STEPS.length) }}
                initial={{ strokeDashoffset: C }}
                transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              />
              <defs>
                <linearGradient id="orbitg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0E7F59" /><stop offset=".6" stopColor="#20B7B0" /><stop offset="1" stopColor="#7654D6" />
                </linearGradient>
              </defs>
              <circle cx="320" cy="320" r="300" fill="none" stroke="#D3E4DB" strokeWidth="1" strokeDasharray="3 8" className="spin-slow" style={{ transformOrigin: "320px 320px" }} />
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full bg-white shadow-[0_30px_80px_-30px_rgba(11,37,64,.35)] border border-line flex flex-col items-center justify-center text-center gap-2 p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center gap-2"
                  style={{ transformPerspective: 600 }}
                >
                  <span className="w-14 h-14 rounded-2xl bg-green-ink text-white flex items-center justify-center shadow-lg shadow-green/30">
                    <Icon name={s[0]} className="text-3xl" />
                  </span>
                  <span className="text-[11px] font-bold tracking-widest text-slate">STEP {String(step + 1).padStart(2, "0")} / 06</span>
                  <h3 className="text-xl font-extrabold text-navy">{s[1]}</h3>
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => setPlaying((p) => !p)} className="inline-flex items-center gap-1 text-xs font-bold text-green-ink rounded-full px-2 py-1 hover:bg-mint">
                <Icon name={playing ? "pause" : "play_arrow"} className="text-base" />
                <span>{playing ? "Pause" : "Play"}</span>
              </button>
            </div>
            <div aria-hidden="true">
              {STEPS.map(([i], k) => {
                const a = -Math.PI / 2 + k * ((Math.PI * 2) / STEPS.length), R = 234;
                return (
                  <button
                    type="button"
                    tabIndex={-1}
                    key={i}
                    onClick={() => pick(k)}
                    data-on={step === k}
                    className="orbit-node flex flex-col items-center gap-2"
                    style={{ ["--x" as string]: `${(Math.cos(a) * R).toFixed(1)}px`, ["--y" as string]: `${(Math.sin(a) * R).toFixed(1)}px` }}
                  >
                    <span className="orbit-dot w-14 h-14 rounded-2xl bg-white border border-line text-navy flex items-center justify-center shadow-md transition">
                      <Icon name={i} className="text-2xl" />
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
