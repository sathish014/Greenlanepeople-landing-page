"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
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
      const scroll = Math.min(window.scrollY / window.innerHeight, 1);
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

  return (
    <section ref={sectionRef} id="home" className="relative bg-hero pt-32 lg:pt-40 pb-16 lg:pb-20 overflow-hidden">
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
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="@container lg:col-span-6 flex flex-col gap-6 z-10 min-w-0">
          <span style={{ ["--d" as string]: 0 }} className="enter self-start inline-flex items-center gap-2 rounded-full bg-white border border-line px-3 py-1.5 text-[11px] min-[390px]:text-xs font-bold text-navy shadow-sm whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-green pulse-dot" />
            {t.eyebrow}
          </span>
          <SplitHeading
            css
            as="h1"
            className="hero-h1 text-[2.3rem] min-[390px]:text-[2.6rem] leading-[1.04] font-extrabold text-navy"
            parts={[t.h1[0], { t: t.h1[1], c: "text-green-ink" }, t.h1[2], { t: t.h1[3], c: "text-ai" }]}
            breaks={[0, 1]}
            style={{ ["--chars" as string]: Math.max(t.h1[0].length, t.h1[1].length, t.h1[2].length + 1 + t.h1[3].length) }}
          />
          <div style={{ ["--d" as string]: 4 }} className="enter flex flex-col gap-3 max-w-xl">
            <p className="text-lg text-slate leading-relaxed">{t.p1}</p>
            <p className="text-base text-slate leading-relaxed">{t.p2}</p>
          </div>
          <div style={{ ["--d" as string]: 5 }} className="enter flex flex-wrap items-center gap-3">
            <Magnetic
              href="#demo"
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
          </div>
          <ul
            style={{ ["--d" as string]: 6 }}
            className="enter grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-0 sm:divide-x sm:divide-line rounded-2xl bg-white/80 border border-line p-3 sm:py-3 sm:px-1 text-[13px] font-semibold text-navy leading-snug max-w-xl"
          >
            {[
              ["forum", t.trust[0], "bg-green-tint text-green-ink"],
              ["supervisor_account", t.trust[1], "bg-teal-tint text-teal-ink"],
              ["admin_panel_settings", t.trust[2], "bg-purple-tint text-purple"],
            ].map(([i, label, c]) => (
              <li key={i} className="flex items-center gap-2.5 sm:px-3">
                <span className={`w-8 h-8 shrink-0 rounded-lg ${c} flex items-center justify-center`}>
                  <Icon name={i} className="text-lg" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Product scene: AI call/chat + workflow trace, in 3D space */}
        <div
          className="enter-scene lg:col-span-6 relative h-[550px] sm:h-[600px] lg:h-[640px]"
          style={{ perspective: 1400 }}
        >
          <div ref={sceneRef} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            <div
              className="absolute left-[56%] top-1/2 w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-br from-[#A6E3C9] via-[#ABE6E2] to-[#CDBFF3] opacity-70"
              style={{ transform: "translate(-50%,-50%) translateZ(-300px) scale(1.2)" }}
            />
            <svg
              className="absolute left-[56%] top-1/2 w-[520px] h-[520px] sm:w-[600px] sm:h-[600px] spin-rot"
              viewBox="0 0 200 200"
              style={{ translate: "-50% -50%", transform: "translateZ(-240px) scale(1.17)" }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="arcg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#16A36A" />
                  <stop offset=".5" stopColor="#20B7B0" />
                  <stop offset="1" stopColor="#7654D6" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="96" fill="none" stroke="url(#arcg)" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="200 410" />
              <circle cx="100" cy="100" r="86" fill="none" stroke="#20B7B0" strokeOpacity=".35" strokeWidth=".6" strokeDasharray="1.5 4" />
            </svg>

            {/* Workflow trace (back) */}
            <div
              className="hidden sm:block absolute right-0 lg:-right-4 top-[7%] w-[330px] xl:w-[350px] rounded-[1.75rem] bg-white border border-line p-5 shadow-[0_50px_100px_-40px_rgba(11,37,64,.45)]"
              style={{ transform: "translateZ(-90px) rotateY(-16deg) rotateX(6deg)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate">{t.trace.kicker}</p>
                  <p className="text-base font-extrabold text-navy">{t.trace.title}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-tint text-green-ink px-2.5 py-1 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green pulse-dot" />
                  {t.trace.live}
                </span>
              </div>
              <ul className="flex flex-col gap-2 text-xs">
                {["t-ai", "t-data", "t-ok", "t-esc"].map((c, k) => [c, ...t.trace.rows[k]]).map(([c, tag, d]) => (
                  <li key={c} className="trace-row flex items-center gap-3 rounded-xl bg-mint px-3 py-2.5">
                    <span className={`tag ${c} min-w-[68px] justify-center`}>{tag}</span>
                    <span className="text-navy font-semibold">{d}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate flex items-center gap-1">
                <Icon name="info" className="text-sm" />
                {t.trace.note}
              </p>
            </div>

            {/* Phone (front) */}
            <div
              className="absolute left-[calc(50%-125px)] sm:left-[4%] lg:left-0 xl:left-[2%] top-[4%] w-[250px] sm:w-[270px]"
              style={{ transform: "translateZ(60px) rotateY(10deg) rotateX(2deg)" }}
            >
              <div className="rounded-[2.6rem] bg-navy p-2.5 shadow-[0_60px_120px_-40px_rgba(11,37,64,.7),inset_0_0_0_2px_rgba(255,255,255,.08)]">
                <div className="relative rounded-[2.1rem] overflow-hidden bg-[#EFF5F2] h-[500px] sm:h-[530px] flex flex-col">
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

            {/* AI voice card */}
            <div className="hidden sm:block absolute right-[2%] bottom-[14%] w-[250px]" style={{ transform: "translateZ(140px)" }}>
              <div className="float-c rounded-2xl p-3.5 bg-navy text-white shadow-[0_24px_60px_-20px_rgba(11,37,64,.6)]">
                <div className="flex items-center gap-3">
                  <span className="relative w-10 h-10 rounded-full bg-green text-white flex items-center justify-center shrink-0">
                    <span className="absolute inset-0 rounded-full bg-green animate-ping opacity-40" />
                    <Icon name="call" fill className="relative" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold">{t.voiceTitle}</p>
                    <p className="text-[11px] text-white/70">{t.voiceQuote}</p>
                  </div>
                </div>
                <VoiceWave />
              </div>
            </div>
            <span className="hidden lg:block absolute right-[6%] top-0" style={{ transform: "translateZ(120px)" }}>
              <span className="float-a inline-flex items-center gap-1.5 rounded-full bg-white border border-line px-3 py-2 text-[11px] font-bold text-navy shadow-lg">
                <Icon name="supervisor_account" fill className="text-base text-green-ink" />
                {t.supervised}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
