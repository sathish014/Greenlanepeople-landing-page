"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const MQ = () => window.matchMedia("(max-width:639px)");
const subscribeMobile = (cb: () => void) => {
  const m = MQ();
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
import { BA_CHIPS, CHALLENGE_ICONS } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { Icon } from "./ui";
import { Reveal } from "./motion";
import { Rail } from "./Rail";
import SectionHead from "./SectionHead";

type T = Dict["challenge"];

function BeforeAfter({ t }: { t: T }) {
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
          {BA_CHIPS.map(([i, x, y, r], k) => (
            <span
              key={i + k}
              className="absolute rounded-xl bg-white border border-dashed border-slate/40 px-2.5 py-1.5 text-[11px] font-semibold text-slate flex items-center gap-1.5 whitespace-nowrap"
              style={{ left: x, top: y, transform: `rotate(${r}deg)` }}
            >
              <Icon name={i} className="text-sm" />
              {t.chips[k]}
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
                GreenLane<br /><span className="text-green-glow">AI</span>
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
          <span className="sm:hidden">{t.beforeShort}</span><span className="hidden sm:inline">{t.beforeLong}</span>
        </span>
        <span className="rounded-full bg-green-ink text-white px-3 py-1 text-xs font-bold shadow-sm">
          <span className="sm:hidden">{t.afterShort}</span><span className="hidden sm:inline">{t.afterLong}</span>
        </span>
      </div>
      <label className="sr-only" htmlFor="ba-range">{t.sliderLabel}</label>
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

export default function Challenge({ t }: { t: T }) {
  return (
    <section id="challenge" className="relative overflow-hidden isolate scroll-mt-20 lg:scroll-mt-24">
      {/* Background: mint wash, fading dot grid, soft brand orbs and faint rings behind the heading */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#F2F8F5_0%,#FFFFFF_55%)]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 75%)",
          }}
        />
        <div className="absolute -top-40 left-[8%] w-[520px] h-[520px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.14), transparent)" }} />
        <div className="absolute -top-24 right-[6%] w-[480px] h-[480px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.11), transparent)" }} />
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.07), transparent)" }} />
        <svg className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-[1100px] h-[560px]" viewBox="0 0 1100 560" fill="none">
          <circle cx="550" cy="40" r="260" stroke="rgba(14,127,89,.10)" />
          <circle cx="550" cy="40" r="380" stroke="rgba(14,127,89,.08)" strokeDasharray="3 9" />
          <circle cx="550" cy="40" r="500" stroke="rgba(118,84,214,.07)" />
        </svg>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green/30 to-transparent" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-14 lg:pb-14">
      <SectionHead
        eyebrow={t.eyebrow}
        icon="link_off"
        h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
        p={t.p}
        art={["phone_missed", "link_off", "forum", "groups"]}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Four equal cards: icon and title side by side on one row, the description starts at the same line in every card */}
        <Rail className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 sm:auto-rows-fr gap-4">
          {t.cards.map(([title, d], k) => (
            <Reveal
              as="article"
              tilt
              d={k}
              key={k}
              className="tilt hover-ring ring-grad h-full rounded-3xl bg-white border border-line p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3 min-h-[2.75rem]">
                <span className="pop w-11 h-11 shrink-0 rounded-2xl bg-green-tint text-green-ink flex items-center justify-center">
                  <Icon name={CHALLENGE_ICONS[k]} className="text-[22px]" />
                </span>
                <h3 className="text-base sm:text-[17px] font-bold text-navy leading-snug">{title}</h3>
              </div>
              <p data-eq="challenge" className="text-sm text-slate leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </Rail>
        <Reveal d={2} className="lg:col-span-7">
          <BeforeAfter t={t} />
        </Reveal>
      </div>
      <Reveal className="mt-8 rounded-2xl bg-navy text-white px-5 py-5 sm:px-6 lg:px-8 lg:py-6 flex flex-row items-center gap-4">
        <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/10 text-green-glow flex items-center justify-center shrink-0">
          <Icon name="lightbulb" className="text-2xl" />
        </span>
        <p className="text-base sm:text-lg font-semibold leading-snug">
          {t.closing[0]} <span className="text-green-glow">{t.closing[1]}</span> {t.closing[2]}
        </p>
      </Reveal>
      </div>
    </section>
  );
}
