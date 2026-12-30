import { Icon } from "./ui";
import type { Dict } from "@/lib/i18n";
import { Reveal } from "./motion";
import { Rail } from "./Rail";
import Lazy3D from "./three/Lazy3D";
import SectionHead from "./SectionHead";

const SMALL: [string, string][] = [
  ["forum", "bg-green-tint text-green-ink"],
  ["settings_suggest", "bg-green-tint text-green-ink"],
  ["sync_alt", "bg-teal-tint text-teal-ink"],
  ["diversity_3", "bg-green-tint text-green-ink"],
];

// Icon chain shown at the bottom of each small card: [icons, last icon is the destination]
const FLOWS: string[][] = [
  ["call", "chat", "sms", "hub"],
  ["bolt", "settings_suggest", "rule", "task_alt"],
  ["dns", "sync_alt", "hub", "local_hospital"],
  ["smart_toy", "sync_alt", "support_agent", "person"],
];

/* A row of icon nodes joined by a marching dashed track with a glowing packet travelling along it.
   SVG SMIL animation, so it needs no stylesheet; the packet hides for reduced motion. */
function FlowRow({ icons, dark = false, delay = 0 }: { icons: string[]; dark?: boolean; delay?: number }) {
  const node = dark ? "bg-white/10 border-white/15 text-green-glow" : "bg-white border-line text-green-ink shadow-sm";
  const end = dark ? "bg-purple border-purple text-white" : "bg-green-ink border-green-ink text-white shadow-md shadow-green/30";
  return (
    <div className="relative flex items-center justify-between h-10" aria-hidden="true">
      <svg className="absolute inset-x-4 top-1/2 -translate-y-1/2 w-[calc(100%-2rem)] h-4 overflow-visible" preserveAspectRatio="none">
        <line x1="0" y1="8" x2="100%" y2="8" stroke={dark ? "rgba(127,224,188,.35)" : "rgba(14,127,89,.28)"} strokeWidth="2" strokeDasharray="4 6">
          <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
        </line>
        <circle className="motion-reduce:hidden" cy="8" r="4" fill={dark ? "#7FE0BC" : "#20B7B0"}>
          <animate attributeName="cx" values="0%;100%" dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" />
        </circle>
      </svg>
      {icons.map((i, k) => (
        <span
          key={k}
          className={`relative w-9 h-9 rounded-xl border flex items-center justify-center ${k === icons.length - 1 ? end : node}`}
        >
          <Icon name={i} className="text-[18px]" />
        </span>
      ))}
    </div>
  );
}

// Live voice waveform for the AI card: bars that rise and fall out of step.
const WAVE = [5, 9, 14, 8, 18, 24, 12, 20, 28, 16, 10, 22, 30, 18, 12, 26, 20, 9, 15, 24, 14, 8, 18, 11, 6];
function Waveform() {
  return (
    <svg className="w-full h-10" viewBox="0 0 250 40" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="wavegrad" x1="0" x2="1">
          <stop offset="0" stopColor="#7FE0BC" /><stop offset=".5" stopColor="#20B7B0" /><stop offset="1" stopColor="#9B82F0" />
        </linearGradient>
      </defs>
      {WAVE.map((h, i) => (
        <rect key={i} x={i * 10 + 2} width="5" rx="2.5" y={20 - h / 2} height={h} fill="url(#wavegrad)">
          <animate attributeName="height" values={`${h};${Math.max(4, 34 - h)};${h}`} dur={`${1.2 + (i % 5) * 0.18}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`${20 - h / 2};${20 - Math.max(4, 34 - h) / 2};${20 - h / 2}`} dur={`${1.2 + (i % 5) * 0.18}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>
  );
}

export default function Platform({ t }: { t: Dict["platform"] }) {
  return (
    <section id="platform" className="bg-mint scroll-mt-20 lg:scroll-mt-24 relative overflow-hidden isolate">
      {/* Background: white-to-mint blend from the section above, masked dot field, brand glows and a faint hub network */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.18) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(180deg, transparent 0%, #000 18%, #000 70%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 18%, #000 70%, transparent 100%)",
          }}
        />
        <div className="absolute top-10 -left-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.16), transparent)" }} />
        <div className="absolute top-0 -right-32 w-[520px] h-[520px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.12), transparent)" }} />
        <div className="absolute bottom-0 left-1/3 w-[700px] h-[420px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.10), transparent)" }} />
        <svg className="hidden lg:block absolute left-1/2 top-4 -translate-x-1/2 w-[1200px] h-[360px]" viewBox="0 0 1200 360" fill="none">
          <g stroke="rgba(14,127,89,.12)" strokeWidth="1.2">
            <path d="M600 120 L330 60 M600 120 L870 60 M600 120 L250 230 M600 120 L950 230 M330 60 L120 140 M870 60 L1080 140 M250 230 L120 140 M950 230 L1080 140" />
          </g>
          <g stroke="rgba(118,84,214,.10)" strokeDasharray="4 8">
            <path d="M330 60 L250 230 M870 60 L950 230 M120 140 L60 300 M1080 140 L1140 300" />
          </g>
          <g fill="rgba(14,127,89,.22)">
            <circle cx="330" cy="60" r="4" /><circle cx="870" cy="60" r="4" /><circle cx="250" cy="230" r="3.5" />
            <circle cx="950" cy="230" r="3.5" /><circle cx="120" cy="140" r="5" /><circle cx="1080" cy="140" r="5" />
          </g>
          <g fill="rgba(118,84,214,.25)"><circle cx="60" cy="300" r="3" /><circle cx="1140" cy="300" r="3" /></g>
        </svg>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green/30 to-transparent" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <SectionHead
          eyebrow={t.eyebrow}
          icon="hub"
          h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
          p={t.p}
          art={["hub", "smart_toy", "account_tree", "auto_awesome"]}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 gap-4">
          <Reveal as="article" tilt className="sm:col-span-2 lg:row-span-3 relative rounded-3xl bg-navy text-white p-6 lg:p-8 flex flex-col gap-3 overflow-hidden min-h-[420px]">
            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full" style={{ background: "radial-gradient(closest-side,rgba(118,84,214,.35),transparent)" }} aria-hidden="true" />
            {/* 3D globe: dotted Earth with live routes between sites */}
            <Lazy3D kind="globe" className="absolute -right-16 -top-16 w-64 h-64 sm:w-[22rem] sm:h-[22rem] sm:-right-14 sm:-top-14" />
            <span className="pop relative w-12 h-12 rounded-2xl bg-purple text-white flex items-center justify-center">
              <Icon name="neurology" className="text-2xl" />
            </span>
            <h3 className="relative text-2xl font-bold">{t.ai.title}</h3>
            <p className="relative text-sm text-white/75 leading-relaxed max-w-[15rem] sm:max-w-xs">{t.ai.desc}</p>
            {/* Fills the middle of the card: live waveform, then channels flowing into the AI engine */}
            <div className="relative mt-6 rounded-2xl bg-white/[.05] border border-white/10 p-4 flex flex-col gap-4" aria-hidden="true">
              <div className="flex items-center gap-3">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full bg-green animate-ping opacity-60" />
                  <span className="relative w-2.5 h-2.5 rounded-full bg-green" />
                </span>
                <Waveform />
              </div>
              <FlowRow dark icons={["call", "chat", "sms", "language", "neurology"]} />
            </div>
            <div className="relative flex-1 pt-6 flex flex-col gap-3" aria-hidden="true">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-white/10 text-green-glow flex items-center justify-center"><Icon name="groups" /></span>
                <span className="text-sm font-semibold">{t.ai.request}</span>
                <span className="ml-auto flex flex-wrap justify-end gap-1.5">
                  {t.ai.channels.map((c) => (
                    <span key={c} className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold">{c}</span>
                  ))}
                </span>
              </div>
              <div className="ml-5 flex-1 min-h-7 w-0.5 flow-line" />
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 p-3">
                <span className="w-11 h-11 rounded-xl bg-purple flex items-center justify-center shrink-0"><Icon name="auto_awesome" fill /></span>
                <span className="text-sm font-bold">{t.ai.engine}</span>
                <span className="ml-auto text-[11px] font-semibold text-white/70 hidden sm:inline">{t.ai.engineSub}</span>
              </div>
              <div className="ml-5 flex-1 min-h-7 w-0.5 flow-line" />
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-green-ink flex items-center justify-center shrink-0"><Icon name="task_alt" /></span>
                <span className="text-sm font-semibold">{t.ai.outcome}</span>
              </div>
            </div>
          </Reveal>
          <Rail className="sm:contents">
          {SMALL.map(([i, c], k) => (
            <Reveal
              as="article"
              tilt
              d={(k % 2) + 1}
              key={i}
              className="tilt hover-ring ring-grad h-full rounded-3xl bg-white border border-line p-5 lg:p-6 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3 min-h-[3rem]">
                <span className={`pop w-12 h-12 shrink-0 rounded-2xl ${c} flex items-center justify-center`}>
                  <Icon name={i} className="text-2xl" />
                </span>
                <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">{t.cards[k][0]}</h3>
              </div>
              <p data-eq="platform" className="text-sm text-slate leading-relaxed">{t.cards[k][1]}</p>
              <div className="mt-auto pt-1">
                <FlowRow icons={FLOWS[k]} delay={k * 0.5} />
              </div>
            </Reveal>
          ))}
          <Reveal as="article" tilt d={1} className="tilt hover-ring ring-grad h-full rounded-3xl bg-white border border-line p-5 lg:p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 min-h-[3rem]">
              <span className="pop w-12 h-12 shrink-0 rounded-2xl bg-teal-tint text-teal-ink flex items-center justify-center">
                <Icon name="insights" className="text-2xl" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">{t.ops[0]}</h3>
            </div>
            <p className="text-sm text-slate leading-relaxed">{t.ops[1]}</p>
            <div className="mt-auto pt-1 flex items-end gap-1.5 h-10" aria-hidden="true">
              {[["bg-green/70", "45%"], ["bg-teal/70", "70%"], ["bg-green/70", "90%"], ["bg-purple/60", "60%"], ["bg-teal/70", "80%"], ["bg-green/70", "100%"], ["bg-purple/60", "55%"]].map(([c, h], i) => (
                <span key={i} className={`flex-1 rounded-t-md ${c} hero-bar`} style={{ height: h }} />
              ))}
            </div>
          </Reveal>
          <Reveal as="article" tilt d={2} className="tilt hover-ring ring-grad h-full rounded-3xl bg-white border border-line p-5 lg:p-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 min-h-[3rem]">
              <span className="pop w-12 h-12 shrink-0 rounded-2xl bg-purple-tint text-purple flex items-center justify-center">
                <Icon name="shield_lock" className="text-2xl" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">{t.secure[0]}</h3>
            </div>
            <p className="text-sm text-slate leading-relaxed">{t.secure[1]}</p>
            {/* Three guard badges (permissions, verified, human oversight) joined by a line */}
            <div className="mt-auto pt-1 relative flex items-center justify-between h-10" aria-hidden="true">
              <span className="absolute left-5 right-5 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-green/40 via-purple/40 to-teal/40" />
              {[["admin_panel_settings", "bg-green-tint text-green-ink"], ["verified", "bg-purple-tint text-purple"], ["supervisor_account", "bg-teal-tint text-teal-ink"]].map(([i, c]) => (
                <span key={i} className={`relative w-10 h-10 rounded-xl border border-white shadow-md flex items-center justify-center ${c}`}>
                  <Icon name={i} className="text-[20px]" />
                </span>
              ))}
            </div>
          </Reveal>
          </Rail>
        </div>
      </div>
    </section>
  );
}
