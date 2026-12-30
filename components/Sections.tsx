import Image from "next/image";
import { CHANNEL_ICONS, IMPL_ICONS, TRUST_ICONS, WHO_ICONS } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { Eyebrow, Icon, LogoMark } from "./ui";
import { Rail } from "./Rail";
import { Magnetic, Reveal, SplitHeading } from "./motion";
import ConsentButton from "./ConsentButton";

/** Splits a one-piece heading into two lines (first navy, second green) at the word break that makes
    the two lines closest in length, so the longer line, and so the fitted font size, is as small as possible. */
function splitHalf(text: string): [string, string] {
  const w = text.split(" ");
  let best = 1;
  for (let k = 1; k < w.length; k++) {
    const len = (i: number) => Math.max(w.slice(0, i).join(" ").length, w.slice(i).join(" ").length);
    if (len(k) < len(best)) best = k;
  }
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
}
import SectionHead from "./SectionHead";

export function ChannelStrip({ t }: { t: Dict["channels"] }) {
  const row = (hidden?: boolean) => (
    <div className="flex gap-4" aria-hidden={hidden || undefined}>
      {CHANNEL_ICONS.map((i, k) => (
        <span key={i} className="inline-flex items-center gap-2.5 rounded-2xl bg-white border border-line pl-2 pr-5 py-2 shadow-sm whitespace-nowrap">
          <span className={`w-9 h-9 rounded-xl ${i === "smart_toy" ? "bg-purple-tint text-purple" : "bg-green-tint text-green-ink"} flex items-center justify-center`}>
            <Icon name={i} />
          </span>
          <span className="text-sm font-bold text-navy">{t.items[k]}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="py-10 border-y border-line bg-white" aria-label={t.aria}>
      <p className="text-center text-xs font-bold uppercase tracking-[.2em] text-slate mb-5">{t.label}</p>
      <div className="relative overflow-hidden marquee-mask">
        <div className="marquee-track flex w-max gap-4">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

export function WhoWeServe({ t }: { t: Dict["who"] }) {
  return (
    <section id="who" className="relative overflow-hidden isolate scroll-mt-20 lg:scroll-mt-24">
      {/* Background: mint-to-white blend from the section above, soft glows and a fading dot field */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-mint to-white" />
        <div className="absolute -left-40 top-1/3 w-[520px] h-[520px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(22,163,106,.10), transparent)" }} />
        <div className="absolute -right-40 top-10 w-[520px] h-[520px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(118,84,214,.10), transparent)" }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.14) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 70% 50% at 50% 75%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 50% at 50% 75%, #000 20%, transparent 75%)",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <SectionHead
          eyebrow={t.eyebrow}
          icon="groups"
          h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
          p={t.p}
          art={["local_hospital", "dentistry", "apartment", "diversity_3"]}
        />
        {/* Six equal cards: icon and title on one row, description below, link row pinned to the bottom */}
        <Rail className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-fr gap-4 lg:gap-5">
          {t.cards.map(([title, d], k) => (
            <Reveal
              as="a"
              href="#demo"
              d={k % 3}
              key={k}
              className="group relative h-full overflow-hidden rounded-3xl bg-white border border-line p-5 lg:p-6 flex flex-col gap-3 hover:border-green/50 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(14,127,89,.45)] transition-[border-color,box-shadow,translate] duration-300"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green via-teal to-purple scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" aria-hidden="true" />
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-mint select-none" aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className="relative flex items-center gap-3 min-h-[3rem] pr-12">
                <span className="w-12 h-12 rounded-2xl bg-green-tint text-green-ink flex items-center justify-center shrink-0 group-hover:bg-green-ink group-hover:text-white group-hover:rotate-6 transition">
                  <Icon name={WHO_ICONS[k]} className="text-2xl" />
                </span>
                <span className="text-base sm:text-[17px] font-bold text-navy leading-snug">{title}</span>
              </span>
              <span data-eq="who" className="relative block text-sm text-slate leading-relaxed">{d}</span>
              <span className="relative mt-auto pt-2 inline-flex items-center gap-1.5 text-sm font-bold text-green-ink" aria-hidden="true">
                <span className="h-px w-6 bg-green-ink/40 group-hover:w-10 transition-all duration-300" />
                <Icon name="arrow_forward" className="text-base group-hover:translate-x-1 transition-transform" />
              </span>
            </Reveal>
          ))}
        </Rail>
      </div>
    </section>
  );
}

export function GlobalTrust({ t, trust }: { t: Dict["global"]; trust: Dict["trust"] }) {
  return (
    <section id="global" className="relative bg-navy text-white overflow-hidden scroll-mt-20 lg:scroll-mt-24">
      <div
        className="absolute inset-0 opacity-[.08]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px" }}
        aria-hidden="true"
      />
      <div className="absolute -left-48 -top-24 w-[640px] h-[640px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(22,163,106,.22),transparent)" }} aria-hidden="true" />
      <div className="absolute -right-24 top-24 w-[680px] h-[680px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(32,183,176,.12),transparent)" }} aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 lg:pt-24 lg:pb-14 grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
        <div className="xl:col-span-6 flex flex-col gap-6">
          {/* Phones: header centred like the other sections */}
          <div className="flex flex-col gap-6 max-sm:items-center max-sm:text-center">
            <Reveal as="span"><Eyebrow dark icon="public">{t.eyebrow}</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold" parts={[t.h[0], { t: t.h[1], c: "text-green-glow" }]} breaks={[0]} />
            <Reveal as="p" className="w-full text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl max-sm:[text-wrap:pretty]">{t.p}</Reveal>
          </div>
          <Rail dark className="flex flex-col gap-3">
            {["EU", "IN", ""].map((code, k) => [code, ...t.regions[k]]).map(([code, title, d], k) => (
              <Reveal key={k} d={k} className="glass-dark rounded-2xl p-5 flex gap-4 hover:bg-white/[.09] transition-colors">
                <span className="w-11 h-11 rounded-xl bg-white/10 text-green-glow flex items-center justify-center shrink-0 font-extrabold text-sm">
                  {code || <Icon name="travel_explore" />}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-sm text-white/70 mt-1">{d}</p>
                </div>
              </Reveal>
            ))}
          </Rail>
        </div>
        {/* Market console: glass panel with a rotating border, live header, isometric platform stack and region chips wired to it */}
        <div className="xl:col-span-6 relative h-[460px] sm:h-[580px] xl:h-auto xl:self-stretch xl:min-h-[620px]">
          <div className="absolute inset-0 rounded-[2rem] p-[1.5px] overflow-hidden shadow-[0_40px_100px_-40px_rgba(0,0,0,.8)]">
            <div
              aria-hidden="true"
              className="absolute inset-[-50%] [animation:spinRot_9s_linear_infinite] motion-reduce:[animation:none]"
              style={{ background: "conic-gradient(from 0deg, transparent 0 60%, #7FE0BC 72%, #20B7B0 82%, #9B82F0 92%, transparent 100%)" }}
            />
            <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-[#081d33] overflow-hidden">
              {/* panel atmosphere */}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-[.08]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] aspect-square rounded-full" style={{ background: "radial-gradient(closest-side, rgba(32,183,176,.25), rgba(118,84,214,.12) 55%, transparent)" }} />
                {/* HUD corner brackets */}
                {["left-4 top-4 border-l-2 border-t-2 rounded-tl-xl", "right-4 top-4 border-r-2 border-t-2 rounded-tr-xl", "left-4 bottom-4 border-l-2 border-b-2 rounded-bl-xl", "right-4 bottom-4 border-r-2 border-b-2 rounded-br-xl"].map((c) => (
                  <span key={c} className={`absolute w-6 h-6 border-green-glow/50 ${c}`} />
                ))}
                {/* scan line sweeping down the panel */}
                <svg className="absolute inset-0 w-full h-full motion-reduce:hidden" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="scang" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#20B7B0" stopOpacity="0" />
                      <stop offset=".5" stopColor="#20B7B0" stopOpacity=".12" />
                      <stop offset="1" stopColor="#20B7B0" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <rect x="0" width="100" height="18" fill="url(#scang)">
                    <animate attributeName="y" from="-18" to="100" dur="6s" repeatCount="indefinite" />
                  </rect>
                </svg>
              </div>

              {/* Live header */}
              <div className="absolute left-5 right-5 top-5 z-10 flex items-start justify-between gap-3">
                <div className="glass-dark rounded-2xl px-4 py-2.5 text-xs !bg-[#0e2d4b]/85">
                  <p className="font-bold flex items-center gap-1.5">
                    <span className="relative flex w-2 h-2">
                      <span className="absolute inset-0 rounded-full bg-green animate-ping opacity-70" />
                      <span className="relative w-2 h-2 rounded-full bg-green" />
                    </span>
                    {t.caption}
                  </p>
                  <p className="text-white/60 mt-0.5">{t.captionSub}</p>
                </div>
                <div className="hidden sm:flex items-end gap-1 h-9 glass-dark rounded-xl px-3 py-2" aria-hidden="true">
                  {[40, 70, 55, 90, 65, 100].map((h, i) => (
                    <span key={i} className="w-1.5 rounded-full bg-gradient-to-t from-green to-green-glow hero-bar" style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>

              {/* Isometric platform: one shared foundation slab with a market module (EU, IN, global) raised on top of it */}
              <div className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] [perspective:1800px]" aria-hidden="true">
                <div className="relative w-full h-full [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-42deg)]">
                  {/* slab thickness */}
                  <div className="absolute inset-0 rounded-[2rem] bg-[#06182b] border border-teal/20" style={{ transform: "translateZ(-22px)" }} />
                  <div className="absolute inset-0 rounded-[2rem] bg-[#0a2640]" style={{ transform: "translateZ(-11px)" }} />
                  {/* foundation slab */}
                  <div className="absolute inset-0 rounded-[2rem] border border-teal/50 bg-gradient-to-br from-[#0f3b5c] via-[#0b2d4b] to-[#14234f] shadow-[0_0_90px_rgba(32,183,176,.35)] overflow-hidden">
                    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(127,224,188,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(127,224,188,.5) 1px,transparent 1px)", backgroundSize: "22px 22px" }} />
                    <div className="absolute inset-[10%] rounded-[1.4rem] border border-dashed border-green-glow/40" />
                    <div className="absolute left-1/2 bottom-[9%] -translate-x-1/2 flex items-center gap-2 text-green-glow">
                      <Icon name="hub" className="text-xl" />
                      <span className="text-sm font-extrabold tracking-wide whitespace-nowrap">GreenLane AI</span>
                    </div>
                  </div>
                  {/* data traces etched into the slab, joining the three modules */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" style={{ transform: "translateZ(1px)" }}>
                    <path d="M28 28 L50 50 L72 34 M50 50 L44 74" stroke="#7FE0BC" strokeOpacity=".7" strokeWidth=".8" strokeDasharray="2 2.5" fill="none">
                      <animate attributeName="stroke-dashoffset" from="9" to="0" dur="1s" repeatCount="indefinite" />
                    </path>
                    <circle cx="50" cy="50" r="3.2" fill="#20B7B0" />
                    <circle cx="50" cy="50" r="6" fill="none" stroke="#20B7B0" strokeOpacity=".5">
                      <animate attributeName="r" values="4;10;4" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" values=".6;0;.6" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  </svg>
                  {/* market modules raised above the slab */}
                  {[
                    ["EU", "left-[12%] top-[12%]", "from-green to-green-ink", "64px", "float-a"],
                    ["IN", "right-[10%] top-[20%]", "from-purple to-[#5B3FB8]", "96px", "float-c"],
                    ["", "left-[30%] bottom-[16%]", "from-teal to-teal-ink", "48px", "float-a"],
                  ].map(([code, pos, tone, z, fl], k) => (
                    <div key={k} className={`absolute ${pos} w-[32%] h-[32%] [transform-style:preserve-3d]`} style={{ transform: `translateZ(${z})` }}>
                      {/* light column down to the slab */}
                      <div
                        className="absolute left-1/2 top-1/2 w-[3px] -translate-x-1/2 origin-top bg-gradient-to-b from-white/70 to-transparent"
                        style={{ height: z, transform: "rotateX(-90deg)" }}
                      />
                      <div className={`${fl} relative w-full h-full rounded-2xl bg-gradient-to-br ${tone} border border-white/30 shadow-[0_20px_40px_-10px_rgba(0,0,0,.6),0_0_40px_rgba(127,224,188,.25)] flex flex-col items-center justify-center gap-1.5 text-white`}>
                        <span className="text-lg sm:text-xl font-extrabold leading-none">
                          {code || (
                            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <circle cx="12" cy="12" r="9" />
                              <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
                            </svg>
                          )}
                        </span>
                        <span className="flex gap-1">
                          {["language", "forum", "dns"].map((i) => (
                            <span key={i} className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center">
                              <Icon name={i} className="text-[13px]" />
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Configurable layers floating around the stack: language, channels, hosting, integrations */}
              <div aria-hidden="true" className="hidden sm:block">
                {[
                  ["language", "left-[18%] top-[22%]", "float-c"],
                  ["forum", "right-[16%] top-[16%]", "float-a"],
                  ["dns", "right-[22%] top-[44%]", "float-c"],
                  ["integration_instructions", "left-[14%] top-[40%]", "float-a"],
                ].map(([i, pos, fl]) => (
                  <span key={i} className={`absolute ${pos} ${fl} w-10 h-10 rounded-full glass-dark text-green-glow flex items-center justify-center shadow-[0_0_24px_rgba(127,224,188,.25)]`}>
                    <Icon name={i} className="text-[20px]" />
                  </span>
                ))}
              </div>

              {/* Beams from each region chip into the platform stack (desktop, where chips sit level with the region cards) */}
              <svg aria-hidden="true" className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {[
                  ["M22 54 Q 34 50 44 50", "#7FE0BC"],
                  ["M78 72 Q 66 62 56 54", "#9B82F0"],
                  ["M26 89 Q 38 74 46 57", "#20B7B0"],
                ].map(([d, c], k) => (
                  <g key={k}>
                    <path d={d} fill="none" stroke={c} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="3 5" vectorEffect="non-scaling-stroke">
                      <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1s" repeatCount="indefinite" />
                    </path>
                    <circle r=".9" fill={c} className="motion-reduce:hidden">
                      <animateMotion dur={`${2.4 + k * 0.4}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                ))}
              </svg>

              {/* Region chips: code, translated region name and a live signal */}
              <div aria-hidden="true">
                {[
                  ["EU", "left-4 top-[30%] lg:left-5 lg:top-[54%]", "float-a", "from-green to-green-ink"],
                  ["IN", "right-4 top-[58%] lg:right-5 lg:top-[72%]", "float-c", "from-purple to-[#5B3FB8]"],
                  ["", "left-6 bottom-6 lg:bottom-auto lg:left-[8%] lg:top-[89%]", "float-a", "from-teal to-teal-ink"],
                ].map(([code, pos, fl, tone], k) => (
                  <span
                    key={k}
                    className={`glass-dark absolute z-10 lg:-translate-y-1/2 ${pos} ${fl} rounded-2xl p-2 pr-4 flex items-center gap-3 !bg-[#0e2d4b]/90 shadow-[0_18px_40px_-18px_rgba(0,0,0,.7)]`}
                  >
                    <span className={`relative w-10 h-10 rounded-xl bg-gradient-to-br ${tone} text-white flex items-center justify-center text-xs font-extrabold shadow-lg`}>
                      {code || (
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
                        </svg>
                      )}
                      <span className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-green-glow border-2 border-[#081d33]" />
                    </span>
                    <span className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold leading-none whitespace-nowrap">{t.regions[k][0]}</span>
                      <span className="flex items-end gap-0.5 h-2.5">
                        {[50, 80, 60, 100, 70].map((h, i) => (
                          <span key={i} className="w-1 rounded-full bg-white/40 hero-bar" style={{ height: `${h}%`, animationDelay: `${(i + k) * 0.12}s` }} />
                        ))}
                      </span>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="trust" className="relative border-t border-white/10 scroll-mt-20 lg:scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-14 lg:pb-16">
          <SectionHead
            dark
            eyebrow={trust.eyebrow}
            icon="shield_lock"
            h={[trust.h[0], { t: trust.h[1], c: "text-green-glow" }]}
            p={trust.p}
            art={["shield_lock", "verified", "fact_check", "admin_panel_settings"]}
          />
          {/* Six equal cards: icon and title on one row, description starting at the same line in every card */}
          <Rail dark className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-fr gap-4 lg:gap-5">
            {trust.cards.map(([title, d], k) => (
              <Reveal
                as="article"
                tilt
                key={k}
                d={k % 3}
                className="group glass-dark relative h-full overflow-hidden rounded-3xl p-5 lg:p-6 flex flex-col gap-3 hover:bg-white/[.09] hover:border-green-glow/30 transition-colors"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-glow/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                <div className="flex items-center gap-3 min-h-[3rem]">
                  <span className={`w-12 h-12 shrink-0 rounded-2xl ${k === 0 ? "bg-purple/30 text-[#C9BBF5]" : "bg-white/10 text-green-glow"} flex items-center justify-center`}>
                    <Icon name={TRUST_ICONS[k]} className="text-2xl" />
                  </span>
                  <h3 className="text-base sm:text-[17px] font-bold leading-snug">{title}</h3>
                </div>
                <p data-eq="trust" className="text-sm text-white/70 leading-relaxed [text-wrap:pretty]">{d}</p>
              </Reveal>
            ))}
          </Rail>
          <Reveal className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-2xl glass-dark px-6 py-5">
            <p className="text-sm text-white/70 xl:whitespace-nowrap">{trust.closing}</p>
            <Magnetic href="#demo" className="magnetic btn-shine shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-green-ink text-white btn-md font-bold hover:bg-green-deep transition-colors shadow-lg shadow-black/20">
              {trust.cta} <Icon name="description" className="text-lg" />
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Implementation({ t }: { t: Dict["impl"] }) {
  return (
    <section id="implementation" className="relative overflow-hidden bg-mint scroll-mt-20 lg:scroll-mt-24">
      {/* Background: navy-to-mint blend under the Trust section, soft glows, masked dot grid and a step roadmap line */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent" />
        <div className="absolute -left-40 top-24 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.16),transparent)]" />
        <div className="absolute -right-40 bottom-0 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(118,84,214,0.16),transparent)]" />
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[60rem] h-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(32,183,176,0.11),transparent)]" />
        <div
          className="absolute inset-0 opacity-[.5]"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.18) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 55%, #000 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 55%, #000 30%, transparent 75%)",
          }}
        />
        <svg className="hidden lg:block absolute inset-x-0 top-[38%] w-full h-[50%]" viewBox="0 0 1200 300" preserveAspectRatio="none">
          <path id="impl-route" d="M-20 60 C 200 60, 260 150, 600 150 S 1000 240, 1220 240" fill="none" stroke="#16A36A" strokeOpacity=".25" strokeWidth="2" strokeDasharray="6 8" vectorEffect="non-scaling-stroke">
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1.4s" repeatCount="indefinite" />
          </path>
          <circle r="5" fill="#16A36A" className="motion-reduce:hidden">
            <animateMotion dur="9s" repeatCount="indefinite" path="M-20 60 C 200 60, 260 150, 600 150 S 1000 240, 1220 240" />
          </circle>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        <SectionHead
          eyebrow={t.eyebrow}
          icon="rocket_launch"
          h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
          p={t.p}
          art={["rocket_launch", "strategy", "tune", "event_available"]}
        />
        {/* Six equal step cards: number badge, icon beside title, description starting on the same line in every card */}
        <Rail className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-fr gap-4 lg:gap-5">
          {t.steps.map(([title, d], k) => (
            <Reveal
              as="article"
              tilt
              key={k}
              d={k % 3}
              className="group relative h-full overflow-hidden rounded-3xl bg-white/95 border border-navy/[.07] p-5 lg:p-6 flex flex-col gap-3 shadow-[0_18px_40px_-28px_rgba(11,37,64,.35)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(14,127,89,.45)] hover:border-green/30 transition-all"
            >
              <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-green via-teal to-purple opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              <span className="absolute right-5 top-4 text-5xl font-extrabold leading-none text-green/[.08] select-none" aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <div className="relative flex items-center gap-3 min-h-[3rem] pr-14">
                <span className={`w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-navy to-[#17406a] text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                  <Icon name={IMPL_ICONS[k]} className="text-2xl" />
                </span>
                <h3 className="text-base sm:text-[17px] font-bold leading-snug text-navy">{title}</h3>
              </div>
              <p data-eq="impl" className="relative text-sm text-slate leading-relaxed [text-wrap:pretty]">{d}</p>
              <div className="relative mt-auto pt-2 flex items-center gap-2 text-[11px] font-bold tracking-[.14em] uppercase text-green-ink/70" aria-hidden="true">
                <span className="w-6 h-6 rounded-full bg-green-tint text-green-ink flex items-center justify-center text-[11px]">{k + 1}</span>
                <span className="flex-1 h-px bg-gradient-to-r from-green/30 to-transparent" />
              </div>
            </Reveal>
          ))}
        </Rail>
      </div>
    </section>
  );
}

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
      <SectionHead
        eyebrow={t.eyebrow}
        icon="info"
        h={[t.h[0], { t: t.h[1], c: "text-green-ink" }]}
        p={t.p}
        art={["code_blocks", "lightbulb", "public", "groups"]}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* DigiMabble: company card with its mark */}
        <Reveal className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-navy text-white p-7 lg:p-9 flex flex-col gap-5">
          <div aria-hidden="true" className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.32),transparent)] pointer-events-none" />
          <div className="relative flex flex-col items-start gap-2.5">
            <h3 className="w-fit rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/20">
              <Image src="/images/digimabble-logo.png" alt="DigiMabble" width={1024} height={236} sizes="200px" className="h-8 sm:h-9 w-auto" />
            </h3>
            <span className="block text-xs font-semibold text-green-glow/90">{t.dmSub}</span>
          </div>
          <p className="relative text-sm text-white/75 leading-relaxed">{t.dmIntro}</p>
          <p className="relative text-xs font-bold uppercase tracking-widest text-green-glow -mb-1">{t.dmCapsLabel}</p>
          <ul className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 lg:flex-1 lg:content-between text-sm text-white/85">
            {["strategy", "devices", "smart_toy", "integration_instructions", "account_tree", "support_agent"].map((i, k) => (
              <li key={i} className="flex items-start gap-2.5"><Icon name={i} className="text-green-glow text-lg shrink-0" />{t.dmCaps[k]}</li>
            ))}
          </ul>
        </Reveal>

        {/* GreenLane AI: what it is, then the founder's photo and quote */}
        <Reveal d={1} className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-mint border border-green/10 p-6 sm:p-7 lg:p-9 flex flex-col gap-6">
          <div aria-hidden="true" className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-[radial-gradient(closest-side,rgba(32,183,176,0.24),transparent)] pointer-events-none" />
          <div className="relative flex items-start gap-4">
            <span className="w-12 h-12 shrink-0 rounded-2xl bg-white text-green shadow-[0_10px_24px_-12px_rgba(14,127,89,.5)] flex items-center justify-center">
              <LogoMark className="w-8 h-8" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-navy">{t.glWhat}</h3>
              <p className="mt-1.5 text-sm text-slate leading-relaxed">{t.glText}</p>
            </div>
          </div>

          <figure className="relative rounded-2xl bg-white border border-green/10 shadow-[0_20px_50px_-30px_rgba(11,37,64,.35)] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[minmax(0,11rem)_1fr] gap-5 sm:gap-6 items-center">
            <div className="relative mx-auto sm:mx-0 w-40 sm:w-full">
              <div aria-hidden="true" className="absolute -inset-1.5 rounded-[1.4rem] bg-gradient-to-br from-green via-teal to-purple opacity-80" />
              <Image
                src="/images/founder-ceo.webp"
                alt="Manivannan Babu"
                width={884}
                height={1186}
                sizes="(min-width: 640px) 176px, 160px"
                className="relative w-full aspect-[4/5] object-cover object-top rounded-2xl border-4 border-white"
              />
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy text-white text-[11px] font-bold px-3 py-1 shadow-lg whitespace-nowrap flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-glow" aria-hidden="true" />
                CEO
              </span>
            </div>
            <div className="relative flex flex-col gap-4">
              <span className="ms ms-fill absolute -right-1 -top-3 !w-auto !h-auto text-[5rem] leading-none text-green/10 select-none" aria-hidden="true">format_quote</span>
              <Eyebrow icon="person">{t.founderLabel}</Eyebrow>
              <blockquote className="relative text-base lg:text-[17px] font-semibold text-navy leading-relaxed">{t.quote}</blockquote>
              <figcaption className="border-t border-green/15 pt-4">
                <span className="block font-bold text-navy">Manivannan Babu</span>
                <span className="block text-sm text-green-ink font-semibold">{t.founderRole}</span>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
      <Reveal as="p" className="mt-6 text-center text-lg font-bold text-navy">
        {t.brand[0]} <span className="text-green-ink">{t.brand[1]}</span>
      </Reveal>
    </section>
  );
}

export function Engagement({ t }: { t: Dict["engagement"] }) {
  const icons = ["apartment", "forum", "record_voice_over", "account_tree", "sync_alt", "support_agent"];
  return (
    <section id="engagement" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 lg:pb-24 scroll-mt-20 lg:scroll-mt-24">
      {/* Dark "configuration studio": pitch and CTAs on the left, a live configurator panel on the right */}
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy text-white shadow-[0_40px_100px_-40px_rgba(11,37,64,.7)]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-32 -top-32 w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.40),transparent)]" />
          <div className="absolute -right-32 -bottom-40 w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(118,84,214,0.40),transparent)]" />
          <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
          <svg className="absolute right-0 top-0 h-full w-1/2 opacity-40" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMid slice">
            {[120, 190, 260, 330].map((r) => (
              <circle key={r} cx="400" cy="200" r={r} fill="none" stroke="#7FE0BC" strokeOpacity=".18" strokeDasharray="3 7" />
            ))}
          </svg>
        </div>

        <div className="relative grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-10 p-4 min-[390px]:p-5 sm:p-8 lg:p-12">
          <div className="xl:col-span-5 flex flex-col gap-5 justify-center max-sm:items-center max-sm:text-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 border border-white/15 pl-1 pr-4 py-1 text-xs font-extrabold uppercase tracking-[.12em] text-green-glow">
              <span className="w-7 h-7 rounded-full bg-green text-white flex items-center justify-center"><Icon name="sell" className="text-base" /></span>
              {t.eyebrow}
            </span>
            <SplitHeading className="h2-md font-extrabold" parts={[splitHalf(t.h)[0], { t: splitHalf(t.h)[1], c: "text-green-glow" }]} breaks={[0]} />
            <p className="text-base text-white/70 leading-relaxed max-sm:[text-wrap:pretty]">{t.p}</p>
            <div className="w-full flex flex-wrap gap-3 pt-1">
              <Magnetic href="#book-demo" className="magnetic btn-shine group w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-green text-white btn-md font-bold hover:bg-green-ink transition-colors shadow-lg shadow-green/30">
                {t.secondary} <Icon name="arrow_forward" className="text-lg group-hover:translate-x-1 transition" />
              </Magnetic>
              <a href="#demo" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/25 text-white btn-md font-bold hover:bg-white hover:text-navy transition">
                <Icon name="forum" className="text-lg" />
                {t.primary}
              </a>
            </div>
          </div>

          {/* Configurator: each factor is a module switched on in the plan */}
          <div className="xl:col-span-7">
            <div className="rounded-3xl bg-white/[.08] border border-white/15 p-4 sm:p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-white/70">{t.listLabel}</p>
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-glow" />
                </span>
              </div>
              <ul className="grid grid-cols-2 auto-rows-fr gap-2.5 sm:gap-3 pt-4">
                {icons.map((i, k) => (
                  <li key={i} className="group relative h-full flex max-sm:flex-col max-sm:items-start items-center gap-3 rounded-2xl bg-white/[.05] border border-white/10 p-3.5 sm:px-4 hover:bg-white/[.1] hover:border-green-glow/40 transition">
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-green to-teal text-white flex items-center justify-center shadow-lg shadow-green/20">
                      <Icon name={i} className="text-xl" />
                    </span>
                    <span className="flex-1 text-sm font-semibold leading-snug">{t.items[k]}</span>
                  </li>
                ))}
              </ul>
              {/* plan summary bar */}
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-green/25 via-teal/15 to-purple/25 border border-white/10 px-4 py-3 flex items-center gap-3" aria-hidden="true">
                <span className="w-9 h-9 shrink-0 rounded-xl bg-white text-green flex items-center justify-center"><LogoMark className="w-6 h-6" /></span>
                <span className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <span className="block h-full w-full rounded-full bg-gradient-to-r from-green-glow via-teal to-[#9B82F0] " />
                </span>
                <span className="text-sm font-extrabold text-green-glow">6/6</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function FaqItem({ q, a, n, open }: { q: string; a: string; n: number; open?: boolean }) {
  return (
    <details className="group relative rounded-2xl bg-white border border-line open:border-green/40 open:shadow-[0_24px_50px_-30px_rgba(14,127,89,.5)] hover:border-green/30 transition overflow-hidden" open={open}>
      <span aria-hidden="true" className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-green via-teal to-purple opacity-0 group-open:opacity-100 transition-opacity" />
      <summary className="flex items-center gap-4 p-4 sm:p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="w-10 h-10 shrink-0 rounded-xl bg-mint text-green-ink text-xs font-extrabold flex items-center justify-center group-open:bg-gradient-to-br group-open:from-green group-open:to-green-ink group-open:text-white transition-colors" aria-hidden="true">
          {String(n).padStart(2, "0")}
        </span>
        <span className="flex-1 font-bold text-navy leading-snug">{q}</span>
        <span className="w-8 h-8 shrink-0 rounded-full border border-line text-green-ink flex items-center justify-center transition-transform group-open:rotate-45 group-open:bg-green-tint group-open:border-transparent" aria-hidden="true">
          <Icon name="add" className="text-lg" />
        </span>
      </summary>
      <p className="text-sm text-slate leading-relaxed px-4 sm:px-5 pb-5 pl-[4.5rem] sm:pl-[5.25rem] -mt-1">{a}</p>
    </details>
  );
}

export function Faq({ t }: { t: Dict["faq"] }) {
  return (
    <section id="faq" className="relative overflow-hidden bg-mint scroll-mt-20 lg:scroll-mt-24">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-40 top-10 w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.16),transparent)]" />
        <div className="absolute -right-40 bottom-0 w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(118,84,214,0.16),transparent)]" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 60% 70% at 30% 40%, #000 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 30% 40%, #000 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8 sm:pb-14 lg:py-20 grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: sticky intro with a big "?" visual and a support card */}
        <div className="xl:col-span-4">
          <div className="xl:sticky xl:top-28 flex flex-col gap-5">
            <div className="flex flex-col gap-5 max-sm:items-center max-sm:text-center">
              <Reveal as="span"><Eyebrow icon="help">{t.eyebrow}</Eyebrow></Reveal>
              <SplitHeading className="h2-xl font-extrabold text-navy" parts={[splitHalf(t.h)[0], { t: splitHalf(t.h)[1], c: "text-green-ink" }]} breaks={[0]} />
            </div>
            <div aria-hidden="true" className="hidden lg:flex relative h-40 items-center">
              <span className="absolute left-0 text-[9rem] leading-none font-black bg-gradient-to-br from-green via-teal to-purple bg-clip-text text-transparent opacity-90 select-none">?</span>
              <span className="absolute left-24 top-4 w-12 h-12 rounded-2xl bg-white shadow-lg text-green-ink flex items-center justify-center float-a"><Icon name="forum" /></span>
              <span className="absolute left-40 top-16 w-10 h-10 rounded-xl bg-white shadow-lg text-purple flex items-center justify-center float-c"><Icon name="support_agent" className="text-xl" /></span>
              <span className="absolute left-32 bottom-0 w-9 h-9 rounded-xl bg-navy shadow-lg text-green-glow flex items-center justify-center float-a"><Icon name="verified" className="text-lg" /></span>
            </div>
            <Reveal className="relative overflow-hidden rounded-3xl bg-navy text-white p-6 flex flex-col gap-4 shadow-[0_30px_60px_-30px_rgba(11,37,64,.7)]">
              <div aria-hidden="true" className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.48),transparent)]" />
              <span className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-green to-teal flex items-center justify-center shadow-lg shadow-green/30">
                <Icon name="support_agent" className="text-2xl" />
              </span>
              <p className="relative text-lg font-bold">{t.support}</p>
              <a href="#demo" className="relative group inline-flex w-fit items-center gap-2 rounded-xl bg-white text-navy px-4 py-2.5 text-sm font-bold hover:bg-green-glow transition">
                {t.supportLink}
                <Icon name="arrow_forward" className="text-lg group-hover:translate-x-1 transition" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Right: numbered accordion */}
        <div className="xl:col-span-8 flex flex-col gap-3">
          {t.items.map(([q, a], k) => (
            <Reveal key={q} d={k % 3}>
              <FaqItem q={q} a={a} n={k + 1} open={k === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Footer links, in the order of the dictionary columns. Section links include the locale path so they
   also work from the legal pages; the legal pages keep the URLs of the previous greenlaneai.com site. */
const footerHrefs = (lang: string) => {
  const s = (id: string) => `/${lang}#${id}`;
  return {
    cols: [
      [s("challenge"), s("capabilities"), s("how"), s("integrations")],
      [s("who"), s("who"), s("who"), s("who")],
      [s("about"), "https://digimabbleai.com", s("global"), s("demo")],
      [s("trust"), `/${lang}/privacy-policy`, `/${lang}/terms-and-conditions`, `/${lang}/gdpr-compliance`, "mailto:info@digimabble.com"],
    ],
    legal: [`/${lang}/privacy-policy`, `/${lang}/terms-and-conditions`, `/${lang}/gdpr-compliance`],
  };
};

const SOCIAL = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/digimabble/",
    path: "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.24 8h4.52v14.5H.24V8zm7.5 0h4.33v1.98h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.93v7.93h-4.51v-7.03c0-1.68-.03-3.84-2.34-3.84-2.34 0-2.7 1.83-2.7 3.72v7.15H7.74V8z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/digimabbleproduct/",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
  },
];

export function Footer({ t, lang }: { t: Dict["footer"]; lang: string }) {
  const hrefs = footerHrefs(lang);
  return (
    <footer className="bg-navy text-white pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-3 lg:col-span-4 flex flex-col gap-4">
            <a href={`/${lang}#top`} className="w-fit leading-none">
              <span className="text-2xl font-extrabold tracking-tight">GreenLane <span className="text-green-glow">AI</span></span>
              <span className="block text-xs font-semibold text-white/60 mt-1.5">Powered by DigiMabble</span>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">{t.tagline} {t.tagline2}</p>
            <a href="mailto:info@digimabble.com" className="w-fit text-sm font-bold text-green-glow hover:text-white">info@digimabble.com</a>
            <ul className="flex items-center gap-2.5">
              {SOCIAL.map((x) => (
                <li key={x.label}>
                  <a
                    href={x.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DigiMabble on ${x.label}`}
                    className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white/80 hover:bg-green hover:border-green hover:text-white transition-colors"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current"><path d={x.path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {t.cols.map(([h, links], c) => (
            <div key={h} className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-glow">{h}</h3>
              <ul className="flex flex-col gap-0 sm:gap-2.5 text-sm text-white/75">
                {links.map((label, k) => {
                  const href = hrefs.cols[c][k];
                  const ext = href.startsWith("http");
                  return (
                    <li key={label}>
                      <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-block py-2 sm:py-0 hover:text-white transition-colors">{label}</a>
                    </li>
                  );
                })}
                {c === 3 && (
                  <li><ConsentButton label={t.cookieSettings} /></li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex items-start xl:items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 text-sm xl:text-[13px] text-white/75 xl:whitespace-nowrap">
          <Icon name="emergency" className="text-[#FFB27A] mt-0.5 xl:mt-0 shrink-0" />
          {t.disclaimer}
        </p>
        <p className="text-center font-extrabold leading-none tracking-tighter text-[12.5vw] xl:text-[10.5rem] whitespace-nowrap overflow-hidden select-none bg-gradient-to-b from-white/15 to-white/0 bg-clip-text text-transparent" aria-hidden="true">
          GreenLane AI
        </p>
        <div className="border-t border-white/10 pt-6 pb-16 sm:pb-0 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          {/* "© 2026 GreenLane AI. All rights reserved." always stays on one line; "Powered by DigiMabble." follows it
              on the same line from tablets up, and on its own line on phones (too narrow for all three sentences). */}
          {(() => {
            const [brand, powered, rights] = t.copyright.split(/(?<=\.) /);
            return (
              <span className="font-semibold text-white text-center sm:whitespace-nowrap">
                <span className="max-sm:block max-sm:text-[11.5px] min-[360px]:whitespace-nowrap">{brand} {rights}</span>{" "}
                <span className="max-sm:block max-sm:mt-1 max-sm:font-medium max-sm:text-white/70">{powered}</span>
              </span>
            );
          })()}
          <nav aria-label={t.legalLabel} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {t.legal.map((label, k) => (
              <a key={label} href={hrefs.legal[k]} className="py-2 sm:py-0 hover:text-white">{label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
