"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const MQ = () => window.matchMedia("(max-width:639px)");
const subscribeMobile = (cb: () => void) => {
  const m = MQ();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
import { BA_CHIPS, CHALLENGES } from "@/lib/content";
import { CARD, Icon, Eyebrow } from "./ui";
import { Reveal, SplitHeading } from "./motion";

function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const mobile = useSyncExternalStore(subscribeMobile, () => MQ().matches, () => false);
  const rest = mobile ? 30 : 50;
  const [dragged, setDragged] = useState<number | null>(null);
  const [anim, setAnim] = useState<number | null>(null);
  const split = dragged ?? anim ?? rest;
  const touched = useRef(false);

  // Demo sweep the first time it scrolls into view
  useEffect(() => {
    if (!inView || reduce) return;
    const ctrl = animate(rest, [rest, 88, 12, rest], {
      duration: 2.5,
      times: [0, 0.28, 0.64, 1],
      ease: "easeInOut",
      onUpdate: (v) => !touched.current && setAnim(v),
      onComplete: () => setAnim(null),
    });
    return () => ctrl.stop();
  }, [inView, reduce, rest]);

  return (
    <div
      ref={ref}
      className="relative h-[420px] sm:h-full sm:min-h-[460px] rounded-[2rem] overflow-hidden border border-line shadow-[0_30px_80px_-40px_rgba(11,37,64,.45)] select-none"
      style={{ ["--split" as string]: `${split}%` }}
    >
      <div className="absolute inset-0 bg-[#EEF1F4] p-6 sm:p-8 flex flex-col">
        <span className="h-6" aria-hidden="true" />
        <div className="relative flex-1 mt-4">
          {BA_CHIPS.map(([i, t, x, y, r]) => (
            <span
              key={t}
              className="absolute rounded-xl bg-white border border-dashed border-slate/40 px-2.5 py-1.5 text-[11px] font-semibold text-slate flex items-center gap-1.5 whitespace-nowrap"
              style={{ left: x, top: y, transform: `rotate(${r}deg)` }}
            >
              <Icon name={i} className="text-sm" />
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="ba-top absolute inset-0 bg-mint p-6 sm:p-8 flex flex-col">
        <span className="h-6" aria-hidden="true" />
        <div className="relative flex-1 mt-2 flex items-center justify-end">
          <div className="relative w-[230px] h-[230px] sm:w-[330px] sm:h-[330px]">
            <svg className="absolute inset-0 w-full h-full spin-slow" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#20B7B0" strokeWidth=".5" strokeDasharray="2 3" />
            </svg>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" aria-hidden="true">
              <g stroke="#16A36A" strokeWidth=".6" opacity=".5">
                <line x1="50" y1="50" x2="50" y2="12" /><line x1="50" y1="50" x2="83" y2="31" /><line x1="50" y1="50" x2="83" y2="69" />
                <line x1="50" y1="50" x2="50" y2="88" /><line x1="50" y1="50" x2="17" y2="69" /><line x1="50" y1="50" x2="17" y2="31" />
              </g>
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-3xl bg-navy text-white flex items-center justify-center shadow-2xl ring-8 ring-white">
              <span className="text-[13px] font-extrabold leading-tight text-center">
                GreenLane<br /><span className="text-[#7FE0BC]">AI</span>
              </span>
            </div>
            {[
              ["call", "50%", "12%"], ["chat", "83%", "31%"], ["calendar_month", "83%", "69%"],
              ["mail", "50%", "88%"], ["dns", "17%", "69%"], ["groups", "17%", "31%"],
            ].map(([i, l, t]) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-2xl bg-white shadow-lg text-green-ink flex items-center justify-center"
                style={{ left: l, top: t }}
              >
                <Icon name={i} />
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="ba-handle absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(11,37,64,.1)] pointer-events-none" aria-hidden="true">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center shadow-xl ring-4 ring-white">
          <Icon name="code" />
        </span>
      </div>
      <div className="absolute top-0 inset-x-0 z-10 p-5 sm:p-8 flex justify-between gap-3 pointer-events-none">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate shadow-sm">
          <span className="sm:hidden">Today</span><span className="hidden sm:inline">Disconnected today</span>
        </span>
        <span className="rounded-full bg-green-ink text-white px-3 py-1 text-xs font-bold shadow-sm">
          <span className="sm:hidden">With GreenLane</span><span className="hidden sm:inline">Coordinated with GreenLane</span>
        </span>
      </div>
      <label className="sr-only" htmlFor="ba-range">Compare disconnected systems with GreenLane coordination</label>
      <input
        id="ba-range"
        type="range"
        min={0}
        max={100}
        value={Math.round(split)}
        onChange={(e) => {
          touched.current = true;
          setDragged(+e.target.value);
        }}
        className="ba-range absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
      />
    </div>
  );
}

export default function Challenge() {
  return (
    <section id="challenge" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20">
      <header className="sec-head">
        <div className="flex flex-col gap-4 lg:max-w-[47rem]">
          <Reveal as="span"><Eyebrow icon="link_off">The challenge</Eyebrow></Reveal>
          <SplitHeading
            className="h2-xl font-extrabold text-navy"
            parts={["Healthcare Is Connected by People.", { t: "But Its Systems Are Often Fragmented.", c: "text-slate/70" }]}
          />
        </div>
        <Reveal as="p" className="text-base text-slate max-w-md">
          Healthcare organisations manage thousands of daily interactions across phone calls, messaging, appointments, administrative systems and internal teams.
          When these run independently, teams spend time coordinating routine tasks instead of focusing on patients.
        </Reveal>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CHALLENGES.map(([i, t, d], k) => (
            <Reveal as="article" tilt d={k} key={t} className={CARD}>
              <span className="pop row-span-2 w-12 h-12 rounded-2xl bg-green-tint text-green-ink flex items-center justify-center">
                <Icon name={i} className="text-2xl" />
              </span>
              <h3 className="text-lg font-bold text-navy">{t}</h3>
              <p className="text-sm text-slate leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal d={2} className="lg:col-span-7">
          <BeforeAfter />
        </Reveal>
      </div>
      <Reveal className="mt-8 rounded-2xl bg-navy text-white px-6 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <span className="w-12 h-12 rounded-2xl bg-white/10 text-[#7FE0BC] flex items-center justify-center shrink-0">
          <Icon name="lightbulb" className="text-2xl" />
        </span>
        <p className="text-lg font-semibold leading-snug">
          Healthcare needs more than another communication tool. It needs <span className="text-[#7FE0BC]">intelligent coordination</span> across the entire operational journey.
        </p>
      </Reveal>
    </section>
  );
}
