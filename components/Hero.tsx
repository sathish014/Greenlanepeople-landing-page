"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ConvoStep, Dict } from "@/lib/i18n";
import { Icon } from "./ui";
import { Magnetic, SplitHeading } from "./motion";

type Msg = { id: number; step: ConvoStep | ["typing"] };

type Phone = Dict["hero"]["phone"];

function ChatItem({ step, p }: { step: Msg["step"]; p: Phone }) {
  const base = "chat-in max-w-[85%] text-[11.5px] leading-snug px-3 py-2 shadow-sm";
  const ai = `${base} self-start bg-white text-navy rounded-2xl rounded-bl-md`;
  const me = `${base} self-end bg-green-ink text-white rounded-2xl rounded-br-md`;
  switch (step[0]) {
    case "typing":
      return (
        <div className={`${ai} py-1`}>
          <span className="typing"><i /><i /><i /></span>
        </div>
      );
    case "me":
      return <div className={me}>{step[1]}</div>;
    case "ai":
      return <div className={ai}>{step[1]}</div>;
    case "chips":
      return (
        <div className="chat-in self-start flex gap-1.5">
          {step[1].map((c, i) => (
            <span key={c} className={`rounded-full border px-2.5 py-1 text-[10.5px] font-bold ${i === 0 ? "border-green-ink bg-green-tint text-green-ink" : "border-line bg-white text-navy"}`}>
              {c}
            </span>
          ))}
        </div>
      );
    case "card":
      return (
        <div className="chat-in self-start w-[85%] rounded-2xl bg-white p-2.5 shadow-sm border border-green/30">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-green-ink text-white flex flex-col items-center justify-center leading-none">
              <span className="text-[8px] font-bold">{p.cardDay}</span>
              <span className="text-[11px] font-extrabold">10:30</span>
            </span>
            <div>
              <p className="text-[11px] font-bold text-navy">{p.cardTitle}</p>
              <p className="text-[10px] text-green-ink font-semibold">{p.cardSub}</p>
            </div>
          </div>
        </div>
      );
  }
}

function PhoneChat({ p }: { p: Phone }) {
  const CONVO = p.convo;
  const reduce = useReducedMotion();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [fading, setFading] = useState(false);
  // Message ids keep counting across restarts (e.g. a language switch), so keys never repeat
  const seq = useRef(0);

  useEffect(() => {
    if (reduce) return;
    let alive = true;
    const ids = seq;
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (fn: () => void, ms: number) => timers.push(setTimeout(() => alive && fn(), ms));
    // ids are allocated outside the state updaters (updaters may run twice in StrictMode)
    const push = (step: Msg["step"]) => {
      const msg = { id: ids.current++, step };
      setMsgs((m) => [...m.slice(-6), msg]);
      return msg.id;
    };

    const next = () => {
      if (i >= CONVO.length) {
        wait(() => {
          setFading(true);
          wait(() => {
            setMsgs([]);
            setFading(false);
            i = 0;
            next();
          }, 500);
        }, 3200);
        return;
      }
      const st = CONVO[i++];
      if (st[0] === "ai") {
        const typingId = push(["typing"]);
        wait(() => {
          const msg = { id: ids.current++, step: st };
          setMsgs((m) => m.map((x) => (x.id === typingId ? msg : x)));
          wait(next, 1400);
        }, 1000);
      } else {
        push(st);
        wait(next, st[0] === "me" ? 1100 : 900);
      }
    };
    wait(next, 900);
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      // drop the old conversation so a new language starts clean
      setMsgs([]);
      setFading(false);
    };
  }, [reduce, CONVO]);

  return (
    <div
      className={`flex-1 flex flex-col justify-end gap-2 px-3 pb-3 pt-2 overflow-hidden transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}
      aria-hidden="true"
    >
      {(reduce ? CONVO.map((s, id) => ({ id, step: s })) : msgs).map((m) => (
        <ChatItem key={m.id} step={m.step} p={p} />
      ))}
    </div>
  );
}

function VoiceWave() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !ref.current) return;
    const bars = [...ref.current.children] as HTMLElement[];
    let wt = 0;
    const iv = setInterval(() => {
      if (document.hidden) return;
      wt += 0.3;
      bars.forEach((b, i) => {
        b.style.height = 18 + Math.abs(Math.sin(i * 0.5 + wt)) * 82 * (0.4 + 0.6 * Math.abs(Math.sin(wt * 0.4 + i * 0.08))) + "%";
      });
    }, 100);
    return () => clearInterval(iv);
  }, [reduce]);
  return (
    <div ref={ref} className="mt-3 flex items-center gap-[3px] h-7" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => (
        <span
          key={i}
          className="flex-1 rounded-full bg-gradient-to-t from-green to-teal transition-[height] duration-100"
          style={{ height: `${Math.round(25 + Math.abs(Math.sin(i * 0.6)) * 75)}%` }}
        />
      ))}
    </div>
  );
}

// Live workflow: steps light up one by one, then hold "all done" before looping
const STEP_TAGS = ["t-ai", "t-data", "t-ok", "t-esc"];

function Pipeline({ tr }: { tr: Dict["hero"]["trace"] }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const iv = setInterval(() => {
      if (!document.hidden) setStep((s) => (s + 1) % 7);
    }, 1000);
    return () => clearInterval(iv);
  }, [reduce]);
  const cur = reduce ? 4 : Math.min(step, 4);

  return (
    <div className="rounded-3xl p-px bg-gradient-to-b from-white/25 via-white/5 to-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)]">
      <div className="rounded-[23px] bg-[#0c2742] p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-white/50">{tr.kicker}</p>
            <p className="mt-0.5 text-[15px] font-extrabold text-white">{tr.title}</p>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-green/15 border border-green/40 text-green-glow px-2.5 py-1 text-[10px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-green-glow pulse-dot" />
            {tr.live}
          </span>
        </div>
        <ol className="relative mt-4 flex flex-col gap-2">
          <span className="absolute left-[19px] top-5 bottom-5 w-[2px] rounded bg-white/10" aria-hidden="true" />
          <span
            className="absolute left-[19px] top-5 w-[2px] rounded bg-gradient-to-b from-green-glow to-teal transition-[height] duration-700"
            style={{ height: `calc((100% - 2.5rem) * ${Math.min(cur, 3) / 3})` }}
            aria-hidden="true"
          />
          {tr.rows.map(([tag, d], k) => {
            const done = k < cur;
            const active = k === cur;
            return (
              <li
                key={tag}
                className={`relative flex items-center gap-3 rounded-2xl px-2 py-2 transition-[background-color,box-shadow] duration-500 ${active ? "bg-white/10 shadow-[0_0_0_1px_rgba(32,183,176,.55),0_0_28px_-6px_rgba(32,183,176,.65)]" : ""}`}
              >
                <span
                  className={`relative z-10 w-[22px] h-[22px] shrink-0 rounded-full flex items-center justify-center transition-colors duration-500 ${done ? "bg-green text-white" : active ? "bg-[#0c2742] shadow-[0_0_0_2px_#20B7B0]" : "bg-[#0c2742] shadow-[0_0_0_1px_rgba(255,255,255,.2)]"}`}
                >
                  {done ? <Icon name="check" className="text-[14px]" /> : active ? <span className="w-2 h-2 rounded-full bg-teal pulse-dot" /> : null}
                </span>
                <span className={`tag ${STEP_TAGS[k]} min-w-[64px] justify-center transition-opacity duration-500 ${done || active ? "" : "opacity-50"}`}>{tag}</span>
                <span className={`text-[12px] font-semibold leading-snug transition-colors duration-500 ${done || active ? "text-white" : "text-white/45"}`}>{d}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[10.5px] text-white/45 flex items-center gap-1">
          <Icon name="info" className="text-sm" />
          {tr.note}
        </p>
      </div>
    </div>
  );
}

// Call duration on the voice card (loops so it never grows long)
function VoiceTimer() {
  const reduce = useReducedMotion();
  const [s, setS] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const iv = setInterval(() => setS((x) => (x + 1) % 60), 1000);
    return () => clearInterval(iv);
  }, [reduce]);
  return (
    <span className="ml-auto shrink-0 inline-flex items-center gap-1 font-mono text-[10px] font-bold text-green-glow tabular-nums">
      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B6B] pulse-dot" />
      00:{String(s).padStart(2, "0")}
    </span>
  );
}

// Hero trust badges: Secure & Private, GDPR Compliant, Healthcare Focused, Global Ready
const BADGE_ICONS = ["shield_lock", "verified", "local_hospital", "public"];
const BADGE_TONES = [
  "from-green to-green-ink shadow-green/30",
  "from-purple to-[#5B3FB8] shadow-purple/30",
  "from-teal to-teal-ink shadow-teal/30",
  "from-[#1D4E7E] to-navy shadow-navy/30",
];

function TrustBadges({ items, className = "", style }: { items: string[]; className?: string; style?: CSSProperties }) {
  return (
    <ul
      style={style}
      className={`relative grid grid-cols-4 rounded-2xl bg-white/90 border border-white shadow-[0_18px_40px_-22px_rgba(11,37,64,.45)] ring-1 ring-line/70 overflow-hidden ${className}`}
    >
      {/* thin brand gradient along the top edge */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-green via-teal to-purple" />
      {items.map((label, k) => (
        <li
          key={k}
          className="group relative flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 px-1 sm:px-3 pt-3.5 pb-3 sm:py-3.5 text-center sm:text-left [&:not(:first-child)]:before:absolute [&:not(:first-child)]:before:left-0 [&:not(:first-child)]:before:top-1/4 [&:not(:first-child)]:before:bottom-1/4 [&:not(:first-child)]:before:w-px [&:not(:first-child)]:before:bg-line"
        >
          <span className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${BADGE_TONES[k % 4]}`}>
            <Icon name={BADGE_ICONS[k % 4]} className="text-[18px] sm:text-[20px]" />
          </span>
          <span className="text-[11.5px] min-[390px]:text-[12.5px] sm:text-[14px] font-bold leading-tight text-navy [text-wrap:balance] hyphens-auto">{label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Hero({ t }: { t: Dict["hero"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current, scene = sceneRef.current;
    if (!section || !scene || reduce) return;
    const hover = window.matchMedia("(hover: hover)").matches;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, visible = true;

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      section.style.setProperty("--sx", e.clientX - r.left + "px");
      section.style.setProperty("--sy", e.clientY - r.top + "px");
      const s = scene.getBoundingClientRect();
      tx = (e.clientX - s.left) / s.width - 0.5;
      ty = (e.clientY - s.top) / s.height - 0.5;
    };
    const onLeave = () => { tx = 0; ty = 0; };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      // Scroll lift only on large screens: on phones the scene sits right under the trust chips and must not ride up into them.
      const scroll = window.innerWidth >= 1024 ? Math.min(window.scrollY / window.innerHeight, 1) : 0;
      scene.style.transform = `rotateY(${cx * 12}deg) rotateX(${-cy * 8}deg) translateY(${scroll * -60}px)`;
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    if (hover) {
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(section);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  // Book a demo + Explore: next to the copy on tablet/desktop, below the product scene on phones
  const ctas = (
    <>
      <Magnetic
        href="#book-demo"
        className="magnetic btn-shine group w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-green-ink text-white btn-lg font-bold hover:bg-green-deep transition-colors shadow-xl shadow-green/30"
      >
        {t.primary} <Icon name="arrow_forward" className="text-lg group-hover:translate-x-1 transition" />
      </Magnetic>
      <a
        href="#capabilities"
        className="group w-full sm:w-auto justify-center inline-flex items-center gap-3 rounded-xl bg-white border-2 border-navy text-navy btn-lg font-bold hover:bg-navy hover:text-white transition"
      >
        <Icon name="explore" className="group-hover:rotate-45 transition-transform duration-500" />
        {t.secondary}
      </a>
    </>
  );

  return (
    <section ref={sectionRef} id="home" className="relative bg-hero pt-[100px] [@media(max-width:639px)_and_(max-height:760px)]:pt-[88px] sm:pt-32 lg:pt-32 [@media(min-width:1024px)_and_(max-height:700px)]:pt-[112px] pb-10 sm:pb-12 lg:pb-6 overflow-hidden">
      <div className="blob blob-a" aria-hidden="true" />
      <div className="blob blob-b" aria-hidden="true" />
      <div className="blob blob-c" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-[.35]"
        style={{
          backgroundImage: "radial-gradient(#20B7B0 1px,transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(60% 60% at 70% 40%,#000,transparent)",
          WebkitMaskImage: "radial-gradient(60% 60% at 70% 40%,#000,transparent)",
        }}
        aria-hidden="true"
      />
      {/* Desktop: scale the whole hero (copy, CTAs, trust strip, product scene) down on short screens,
          e.g. laptops at 125-150% display scaling, so all of it fits on the first screen */}
      <div className="relative max-w-7xl lg:max-w-[calc(80rem/var(--z,1))] mx-auto px-4 sm:px-6 lg:px-[calc(1.5rem/var(--z,1))] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:[zoom:var(--z,1)] [@media(min-width:1024px)_and_(min-height:761px)_and_(max-height:820px)]:[--z:.96] [@media(min-width:1024px)_and_(min-height:701px)_and_(max-height:760px)]:[--z:.92] [@media(min-width:1024px)_and_(min-height:641px)_and_(max-height:700px)]:[--z:.85] [@media(min-width:1024px)_and_(min-height:581px)_and_(max-height:640px)]:[--z:.77] [@media(min-width:1024px)_and_(max-height:580px)]:[--z:.68]">
        <div className="@container lg:col-span-6 flex flex-col gap-4 sm:gap-6 z-10 min-w-0">
          <SplitHeading
            css
            as="h1"
            className="hero-h1 text-[1.4rem] min-[360px]:text-[1.6rem] min-[390px]:text-[1.75rem] min-[430px]:text-[1.9rem] leading-[1.15] sm:leading-[1.04] font-extrabold text-navy"
            parts={[t.h1[0], { t: t.h1[1], c: "text-green-ink" }, t.h1[2], { t: t.h1[3], c: "text-ai" }]}
            breaks={[0, 1]}
            flowOnPhones
            style={{ ["--chars" as string]: Math.max(t.h1[0].length, t.h1[1].length, t.h1[2].length + 1 + t.h1[3].length) }}
          />
          {/* Phones: wrapper flattens so p2 can drop below the buttons, keeping both CTAs on the first screen */}
          <div className="contents sm:flex sm:flex-col sm:gap-3 sm:max-w-[44rem]">
            <p style={{ ["--d" as string]: 4 }} className="enter text-base [@media(max-width:639px)_and_(max-height:760px)]:text-[15px] sm:text-lg lg:text-xl text-slate leading-relaxed [@media(max-width:639px)_and_(max-height:760px)]:leading-normal">{t.p1}</p>
            <p style={{ ["--d" as string]: 4 }} className="enter max-sm:order-1 max-sm:hidden text-base sm:text-lg lg:text-xl text-slate leading-relaxed">{t.p2}</p>
          </div>
          <div style={{ ["--d" as string]: 5 }} className="enter max-sm:hidden flex flex-wrap items-center gap-3">{ctas}
          </div>
          <TrustBadges items={t.badges} className="enter max-sm:hidden sm:max-w-[44rem]" style={{ ["--d" as string]: 6 }} />
        </div>

        {/* Phones only: trust strip above the product scene */}
        <TrustBadges items={t.badges} className="sm:hidden -mt-3" />

        {/* Product scene: dark "AI command stage" — patient chat, incoming channels, live workflow, voice agent */}
        <div
          className="enter-scene lg:col-span-6 relative max-sm:-mt-4 h-[560px] sm:h-[600px] lg:h-auto lg:self-stretch lg:min-h-[580px] lg:max-xl:[zoom:.8]"
          style={{ perspective: 1400 }}
        >
          <div ref={sceneRef} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {/* Stage: rotating light border, aurora glow, faint grid */}
            <div
              className="absolute top-[3%] bottom-[3%] left-[4%] right-[4%] sm:left-[16%] sm:right-0 rounded-[2.25rem] overflow-hidden shadow-[0_60px_120px_-40px_rgba(7,26,46,.75)]"
              style={{ transform: "translateZ(-120px)" }}
              aria-hidden="true"
            >
              <div
                className="absolute -inset-[45%] [animation:spinRot_7s_linear_infinite] motion-reduce:[animation:none]"
                style={{ background: "conic-gradient(from 0deg, transparent 0 58%, #20B7B0 68%, #16A36A 76%, #7654D6 86%, transparent 94%)" }}
              />
              <div className="absolute inset-[2px] rounded-[calc(2.25rem-2px)] bg-[#071a2e] overflow-hidden">
                <div className="absolute -left-24 -top-24 w-80 h-80 rounded-full [animation:drift1_16s_ease-in-out_infinite] motion-reduce:[animation:none]" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.6), transparent)" }} />
                <div className="absolute -right-28 top-1/3 w-96 h-96 rounded-full [animation:drift2_20s_ease-in-out_infinite] motion-reduce:[animation:none]" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.55), transparent)" }} />
                <div className="absolute left-1/4 -bottom-36 w-80 h-80 rounded-full [animation:drift3_18s_ease-in-out_infinite] motion-reduce:[animation:none]" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.5), transparent)" }} />
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                    maskImage: "radial-gradient(75% 65% at 62% 38%, #000, transparent)",
                    WebkitMaskImage: "radial-gradient(75% 65% at 62% 38%, #000, transparent)",
                  }}
                />
              </div>
            </div>

            {/* Incoming channels, funnelling into the workflow */}
            <div className="hidden sm:block absolute top-[5%] right-[5%] w-[290px]" style={{ transform: "translateZ(-30px)" }} aria-hidden="true">
              <div className="flex items-center justify-between rounded-2xl bg-[#0f2c49]/90 border border-white/10 px-3 py-2">
                {["call", "chat", "sms", "forum"].map((ic, k) => (
                  <span
                    key={ic}
                    className="w-8 h-8 rounded-xl bg-white/10 text-green-glow flex items-center justify-center [animation:pulseRing_2.4s_ease-out_infinite] motion-reduce:[animation:none]"
                    style={{ animationDelay: `${k * 0.6}s` }}
                  >
                    <Icon name={ic} fill className="text-[18px]" />
                  </span>
                ))}
              </div>
              <svg className="block w-full h-[26px]" viewBox="0 0 290 26" fill="none">
                <defs>
                  <linearGradient id="beamg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7FE0BC" stopOpacity=".9" />
                    <stop offset="1" stopColor="#20B7B0" stopOpacity=".35" />
                  </linearGradient>
                </defs>
                {[28, 106, 184, 262].map((x, k) => {
                  const d = `M${x} 0 C${x} 14 145 10 145 26`;
                  return (
                    <g key={x}>
                      <path d={d} stroke="url(#beamg)" strokeWidth="1.5" strokeDasharray="3 5">
                        {!reduce && <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.9s" repeatCount="indefinite" />}
                      </path>
                      {!reduce && (
                        <circle r="2.5" fill="#7FE0BC">
                          <animateMotion dur="1.6s" begin={`${k * 0.4}s`} repeatCount="indefinite" path={d} />
                        </circle>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Live workflow */}
            <div className="hidden sm:block absolute right-[5%] top-[19%] w-[290px]" style={{ transform: "translateZ(-10px)" }}>
              {/* beam from the phone into the workflow */}
              <svg className="absolute right-full top-[38%] w-[72px] h-[44px] overflow-visible" viewBox="0 0 72 44" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="beamh" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#20B7B0" stopOpacity=".2" />
                    <stop offset="1" stopColor="#7FE0BC" />
                  </linearGradient>
                </defs>
                <path d="M0 34 C30 34 36 10 72 10" stroke="url(#beamh)" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round">
                  {!reduce && <animate attributeName="stroke-dashoffset" from="18" to="0" dur="0.8s" repeatCount="indefinite" />}
                </path>
                <circle cx="72" cy="10" r="3.5" fill="#7FE0BC" />
                {!reduce && (
                  <circle r="3" fill="#fff">
                    <animateMotion dur="1.4s" repeatCount="indefinite" path="M0 34 C30 34 36 10 72 10" />
                  </circle>
                )}
              </svg>
              <Pipeline tr={t.trace} />
            </div>

            {/* Phone (front), popping out of the stage */}
            <div
              className="absolute left-[calc(50%-125px)] sm:left-[3%] lg:left-0 top-[3%] w-[250px] sm:w-[262px] max-sm:![transform:none]"
              style={{ transform: "translateZ(80px) rotateY(9deg) rotateX(2deg)" }}
            >
              <div className="float-a relative">
                <div
                  className="absolute -inset-5 rounded-[3.4rem] opacity-60 blur-2xl"
                  style={{ background: "linear-gradient(160deg, #20B7B0, #16A36A 45%, #7654D6)" }}
                  aria-hidden="true"
                />
                <div className="relative rounded-[2.6rem] p-2.5 bg-gradient-to-b from-[#24476b] via-[#0b2540] to-[#071a2e] shadow-[0_60px_120px_-40px_rgba(7,26,46,.8),inset_0_0_0_1.5px_rgba(255,255,255,.14)]">
                  <div className="relative rounded-[2.1rem] overflow-hidden bg-[#EFF5F2] h-[500px] sm:h-[520px] flex flex-col">
                    <div className="absolute left-1/2 top-2 -translate-x-1/2 w-24 h-6 rounded-full bg-navy z-10" />
                    <div className="flex items-center justify-between px-6 pt-3 text-[10px] font-bold text-navy">
                      <span>9:41</span>
                      <span className="flex items-center gap-1">
                        <Icon name="signal_cellular_alt" className="text-xs" />
                        <Icon name="wifi" className="text-xs" />
                        <Icon name="battery_full" className="text-xs" />
                      </span>
                    </div>
                    <div className="mt-3 mx-3 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-sm">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-green via-teal to-purple text-white flex items-center justify-center">
                        <Icon name="auto_awesome" fill className="text-lg" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-navy leading-tight">{t.phone.clinic}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-green-ink font-semibold flex items-start gap-1">
                          <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-green shrink-0" />
                          {t.phone.status}
                        </p>
                      </div>
                    </div>
                    <PhoneChat p={t.phone} />
                    <div className="mx-3 mb-4 flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm">
                      <span className="flex-1 text-[11px] text-slate/70">{t.phone.message}</span>
                      <span className="w-7 h-7 rounded-full bg-green-ink text-white flex items-center justify-center">
                        <Icon name="mic" fill className="text-sm" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI voice agent */}
            <div className="hidden sm:block absolute right-[2%] bottom-[1%] w-[270px]" style={{ transform: "translateZ(110px)" }}>
              <div className="float-c rounded-2xl p-px bg-gradient-to-br from-teal/80 via-white/10 to-purple/70 shadow-[0_30px_70px_-25px_rgba(7,26,46,.9)]">
                <div className="rounded-[15px] bg-[#0b2540] p-3.5 text-white">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-green to-teal flex items-center justify-center shrink-0 [animation:pulseRing_1.6s_ease-out_infinite] motion-reduce:[animation:none]">
                      <Icon name="call" fill />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold flex items-center gap-2">
                        <span className="truncate">{t.voiceTitle}</span>
                        <VoiceTimer />
                      </p>
                      <p className="text-[11px] text-white/65 leading-snug">{t.voiceQuote}</p>
                    </div>
                  </div>
                  <VoiceWave />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Phones only: CTAs below the product scene */}
        <div className="sm:hidden -mt-2 flex flex-col gap-3">{ctas}</div>
      </div>
    </section>
  );
}
