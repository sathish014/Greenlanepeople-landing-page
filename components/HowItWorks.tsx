"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { STEP_ICONS } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { Icon } from "./ui";
import { Reveal } from "./motion";
import SectionHead from "./SectionHead";

const C = 1571; // circumference of r=250

export default function HowItWorks({ t }: { t: Dict["how"] }) {
  const STEPS = t.steps;
  const n = STEPS.length;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const iv = setInterval(() => setStep((s) => (s + 1) % n), 3200);
    return () => clearInterval(iv);
  }, [playing, inView, reduce, restartKey, n]);

  const pick = (i: number) => {
    setStep(i);
    setRestartKey((k) => k + 1);
  };
  const s = STEPS[step];
  const total = String(STEPS.length).padStart(2, "0");

  return (
    <section ref={ref} id="how" className="bg-mint scroll-mt-20 lg:scroll-mt-24 relative overflow-hidden isolate">
      {/* Background: white-to-mint blend, masked dots, brand glows and a winding route with a travelling packet */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-white to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.18) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(180deg, transparent 0%, #000 20%, #000 75%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 20%, #000 75%, transparent 100%)",
          }}
        />
        <div className="absolute top-16 -left-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.15), transparent)" }} />
        <div className="absolute top-0 -right-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.12), transparent)" }} />
        <div className="absolute bottom-0 right-1/4 w-[640px] h-[420px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.12), transparent)" }} />
        <svg className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-[1200px] h-[380px]" viewBox="0 0 1200 380" fill="none">
          <path id="how-route" d="M40 340 C 110 340, 150 60, 300 26 L 900 26 C 1050 60, 1090 340, 1160 340" stroke="rgba(14,127,89,.16)" strokeWidth="2" strokeDasharray="6 10" strokeLinecap="round">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.6s" repeatCount="indefinite" />
          </path>
          {[[40, 340], [300, 26], [600, 26], [900, 26], [1160, 340]].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r="10" fill="#fff" stroke="rgba(14,127,89,.25)" />
              <circle cx={x} cy={y} r="4" fill={k % 2 ? "#7654D6" : "#16A36A"} opacity=".55" />
            </g>
          ))}
          <circle r="5" fill="#20B7B0" className="motion-reduce:hidden">
            <animateMotion dur="7s" repeatCount="indefinite" path="M40 340 C 110 340, 150 60, 300 26 L 900 26 C 1050 60, 1090 340, 1160 340" />
          </circle>
        </svg>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green/30 to-transparent" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <SectionHead
          eyebrow={t.eyebrow}
          icon="route"
          h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
          p={t.p}
          art={["route", "sync_alt", "task_alt", "settings_suggest"]}
        />
        {/* Dark product stage: steps on the left, live orbit on the right */}
        <Reveal className="relative rounded-[2rem] bg-navy text-white overflow-hidden isolate p-4 sm:p-8 lg:p-10 shadow-[0_40px_90px_-40px_rgba(11,37,64,.7)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "44px 44px" }} />
            <div className="absolute -left-32 -top-32 w-[520px] h-[520px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.32), transparent)" }} />
            <div className="absolute -right-24 top-1/4 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.28), transparent)" }} />
            <div className="absolute left-1/3 -bottom-40 w-[620px] h-[420px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.2), transparent)" }} />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-glow/60 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              {/* Progress: step counter and bar */}
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="text-[11px] font-bold tracking-[.2em] text-green-glow whitespace-nowrap">
                  {t.step} {String(step + 1).padStart(2, "0")} / {total}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-green via-teal to-purple"
                    animate={{ width: `${((step + 1) / n) * 100}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </div>

              <ol className="relative flex flex-col gap-1.5" role="tablist" aria-label={t.stepsLabel}>
                {/* Vertical rail behind the step numbers */}
                <span className="absolute left-[2.15rem] top-6 bottom-6 w-px bg-white/10" aria-hidden="true" />
                {STEPS.map(([title, d], i) => {
                  const on = step === i, done = i < step;
                  return (
                    <li key={i} className="relative">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => pick(i)}
                        className={`relative w-full text-left rounded-2xl px-4 py-3 flex gap-4 items-start transition border ${on ? "bg-white/[.08] border-white/15 shadow-[0_18px_40px_-20px_rgba(0,0,0,.6)]" : "border-transparent hover:bg-white/[.04]"}`}
                      >
                        <span
                          className={`relative z-10 w-9 h-9 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 transition border ${on ? "bg-gradient-to-br from-green to-teal border-transparent text-white shadow-[0_0_0_6px_rgba(22,163,106,.18)]" : done ? "bg-[#0f3a3f] border-green/40 text-green-glow" : "bg-navy border-white/15 text-white/60"}`}
                        >
                          {done ? <Icon name="check" className="text-[18px]" /> : String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1 pt-1.5">
                          <span className={`block font-bold leading-tight transition-colors ${on ? "text-white" : "text-white/70"}`}>{title}</span>
                          <span className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0"}`}>
                            <span className="min-h-0 overflow-hidden text-sm text-white/65 leading-relaxed">{d}</span>
                          </span>
                          {on && playing && !reduce && (
                            <span className="block mt-3 h-0.5 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                              <motion.span
                                key={`${step}-${restartKey}`}
                                className="block h-full bg-green-glow"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 3.2, ease: "linear" }}
                              />
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="rounded-2xl bg-white/[.06] border border-white/10 border-l-4 border-l-green-glow px-5 py-4 text-sm font-semibold text-white/85">
                {t.closing}
              </p>
            </div>

            <div className="lg:col-span-7 hidden lg:flex justify-center">
              <div className="relative w-[540px] h-[540px]">
                <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 640 640" aria-hidden="true">
                  <defs>
                    <linearGradient id="orbitg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#7FE0BC" />
                      <stop offset=".5" stopColor="#20B7B0" />
                      <stop offset="1" stopColor="#9B82F0" />
                    </linearGradient>
                    <filter id="orbitglow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" />
                    </filter>
                    <radialGradient id="orbitcore">
                      <stop offset="0" stopColor="rgba(32,183,176,.35)" />
                      <stop offset="1" stopColor="rgba(32,183,176,0)" />
                    </radialGradient>
                  </defs>
                  <circle cx="320" cy="320" r="200" fill="url(#orbitcore)" />
                  <circle cx="320" cy="320" r="300" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" strokeDasharray="3 8" className="spin-slow" style={{ transformOrigin: "320px 320px" }} />
                  <circle cx="320" cy="320" r="170" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
                  <circle cx="320" cy="320" r="250" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="3" />
                  {/* Blurred copy of the progress arc gives it a glow */}
                  <motion.circle
                    cx="320" cy="320" r="250" fill="none" stroke="url(#orbitg)" strokeWidth="10" strokeLinecap="round" filter="url(#orbitglow)" opacity=".7"
                    transform="rotate(-90 320 320)" strokeDasharray={C}
                    animate={{ strokeDashoffset: C * (1 - (step + 1) / n) }}
                    initial={{ strokeDashoffset: C }}
                    transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                  <motion.circle
                    cx="320" cy="320" r="250" fill="none" stroke="url(#orbitg)" strokeWidth="4" strokeLinecap="round"
                    transform="rotate(-90 320 320)" strokeDasharray={C}
                    animate={{ strokeDashoffset: C * (1 - (step + 1) / n) }}
                    initial={{ strokeDashoffset: C }}
                    transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                  {/* Marching spoke from the hub to the active step */}
                  <line
                    x1="320" y1="320"
                    x2={320 + Math.cos(-Math.PI / 2 + step * ((Math.PI * 2) / n)) * 250}
                    y2={320 + Math.sin(-Math.PI / 2 + step * ((Math.PI * 2) / n)) * 250}
                    stroke="url(#orbitg)" strokeWidth="2" strokeDasharray="4 7" opacity=".7"
                  >
                    <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite" />
                  </line>
                </svg>

                {/* Centre hub: rotating conic ring around a glass core */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[236px] h-[236px] rounded-full p-[2px] overflow-hidden">
                  <div
                    className="absolute inset-[-40%] [animation:spinRot_6s_linear_infinite] motion-reduce:[animation:none]"
                    style={{ background: "conic-gradient(from 0deg, transparent 0 55%, #7FE0BC 70%, #20B7B0 80%, #9B82F0 90%, transparent 100%)" }}
                  />
                  <div className="relative w-full h-full rounded-full bg-[#0d2b49] flex flex-col items-center justify-center text-center gap-2 p-7 shadow-[inset_0_0_40px_rgba(32,183,176,.18)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 1.08, filter: "blur(4px)" }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-col items-center gap-2"
                      >
                        <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green to-teal text-white flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(32,183,176,.7)]">
                          <Icon name={STEP_ICONS[step]} className="text-3xl" />
                        </span>
                        <span className="text-[11px] font-bold tracking-[.2em] text-green-glow">
                          {t.step} {String(step + 1).padStart(2, "0")} / {total}
                        </span>
                        <h3 className="text-xl font-extrabold text-white leading-tight">{s[0]}</h3>
                      </motion.div>
                    </AnimatePresence>
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-green-glow rounded-full px-3 py-1 bg-white/5 border border-white/10 hover:bg-white/10"
                    >
                      <Icon name={playing ? "pause" : "play_arrow"} className="text-base" />
                      <span>{playing ? t.pause : t.play}</span>
                    </button>
                  </div>
                </div>

                <div aria-hidden="true">
                  {STEP_ICONS.map((i, k) => {
                    const a = -Math.PI / 2 + k * ((Math.PI * 2) / n), R = 211;
                    const on = step === k, done = k < step;
                    return (
                      <button
                        type="button"
                        tabIndex={-1}
                        key={i}
                        onClick={() => pick(k)}
                        className="absolute transition-transform duration-500"
                        style={{
                          left: `calc(50% + ${(Math.cos(a) * R).toFixed(1)}px)`,
                          top: `calc(50% + ${(Math.sin(a) * R).toFixed(1)}px)`,
                          transform: `translate(-50%, -50%) scale(${on ? 1.15 : 1})`,
                        }}
                      >
                        {on && <span className="absolute inset-0 rounded-2xl bg-green/40 animate-ping motion-reduce:hidden" />}
                        <span
                          className={`relative w-14 h-14 rounded-2xl border flex items-center justify-center transition-colors duration-500 ${on ? "bg-gradient-to-br from-green to-teal border-transparent text-white shadow-[0_0_0_8px_rgba(22,163,106,.18),0_14px_34px_-8px_rgba(32,183,176,.8)]" : done ? "bg-[#0f3a3f] border-green/40 text-green-glow" : "bg-[#0f2f4f] border-white/15 text-white/70"}`}
                        >
                          <Icon name={i} className="text-2xl" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
