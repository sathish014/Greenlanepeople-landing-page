import { CHANNEL_ICONS, IMPL_ICONS, TRUST_ICONS, WHO_ICONS } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { CARD, Eyebrow, Icon } from "./ui";
import { Magnetic, Reveal, SplitHeading } from "./motion";
import Lazy3D from "./three/Lazy3D";
import ConsentButton from "./ConsentButton";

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
    <section id="who" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
      <header className="sec-head">
        <div className="flex flex-col gap-4 lg:max-w-[47rem]">
          <Reveal as="span"><Eyebrow icon="groups">{t.eyebrow}</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h[0], { t: t.h[1], c: "text-green-ink" }]} />
        </div>
        <Reveal as="p" className="text-base text-slate max-w-md">{t.p}</Reveal>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {t.cards.map(([title, d], k) => (
          <Reveal
            as="a"
            href="#demo"
            d={k % 3}
            key={k}
            className="group rounded-2xl bg-white border border-line p-5 flex items-start gap-4 hover:border-green-ink hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(14,127,89,.45)] transition-[border-color,box-shadow,translate] duration-300"
          >
            <span className="w-12 h-12 rounded-xl bg-green-tint text-green-ink flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Icon name={WHO_ICONS[k]} />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-bold text-navy leading-snug">{title}</span>
              <span className="mt-1 block text-sm text-slate">{d}</span>
            </span>
            <Icon name="arrow_forward" className="ml-auto shrink-0 self-center text-slate/40 group-hover:text-green-ink group-hover:translate-x-1 transition" />
          </Reveal>
        ))}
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
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <Reveal as="span"><Eyebrow dark icon="public">{t.eyebrow}</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold" parts={[t.h[0], { t: t.h[1], c: "text-green-glow" }]} />
          <Reveal as="p" className="text-base text-white/75 leading-relaxed max-w-lg">{t.p}</Reveal>
          <div className="flex flex-col gap-3">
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
          </div>
          <Reveal as="p" className="text-base font-bold text-green-glow">{t.closing}</Reveal>
        </div>
        <div className="lg:col-span-6 relative h-[340px] sm:h-[520px]">
          <Lazy3D
            kind="globe"
            label={t.globeLabel}
            className="absolute inset-0"
            fallback={<div className="absolute inset-[15%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#20B7B0,#16A36A_45%,#7654D6_100%)] opacity-60" />}
          />
          <div className="glass-dark absolute left-0 bottom-6 rounded-2xl px-4 py-3 text-xs backdrop-blur-md">
            <p className="font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green pulse-dot" />
              {t.caption}
            </p>
            <p className="text-white/60 mt-0.5">{t.captionSub}</p>
          </div>
        </div>
      </div>

      <div id="trust" className="relative border-t border-white/10 scroll-mt-20 lg:scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <header className="sec-head">
            <div className="flex flex-col gap-4 lg:max-w-[47rem]">
              <Reveal as="span"><Eyebrow dark icon="shield_lock">{trust.eyebrow}</Eyebrow></Reveal>
              <SplitHeading className="h2-xl font-extrabold" parts={[trust.h[0], { t: trust.h[1], c: "text-green-glow" }]} />
            </div>
            <Reveal as="p" className="text-base text-white/70 max-w-md">{trust.p}</Reveal>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trust.cards.map(([title, d], k) => (
              <Reveal
                as="article"
                tilt
                key={k}
                d={k % 3}
                className="glass-dark rounded-3xl p-5 sm:p-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 sm:flex sm:flex-col sm:gap-3 hover:bg-white/[.09] transition-colors"
              >
                <span className={`row-span-2 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${k === 0 ? "bg-purple/30 text-[#C9BBF5]" : "bg-white/10 text-green-glow"} flex items-center justify-center`}>
                  <Icon name={TRUST_ICONS[k]} />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-2xl glass-dark px-6 py-5">
            <p className="text-sm text-white/70 max-w-2xl">{trust.closing}</p>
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
    <section id="implementation" className="bg-mint py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="rocket_launch">{t.eyebrow}</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h[0], { t: t.h[1], c: "text-green-ink" }]} />
          </div>
        </header>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.steps.map(([title, d], k) => (
            <Reveal as="article" tilt key={k} d={k % 3} className={`${CARD} relative overflow-hidden`}>
              <span className="absolute right-4 top-2 sm:right-5 sm:top-3 text-4xl sm:text-6xl font-extrabold text-mint select-none" aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className={`pop relative row-span-2 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${k === 5 ? "bg-green-ink" : "bg-navy"} text-white flex items-center justify-center`}>
                <Icon name={IMPL_ICONS[k]} />
              </span>
              <h3 className="relative text-lg font-bold text-navy">{title}</h3>
              <p className="relative text-sm text-slate leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
      <header className="sec-head">
        <div className="flex flex-col gap-4 lg:max-w-[47rem]">
          <Reveal as="span"><Eyebrow icon="info">{t.eyebrow}</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h[0], { t: t.h[1], c: "text-green-ink" }]} />
        </div>
        <Reveal as="p" className="text-base text-slate max-w-md">{t.p}</Reveal>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-5 rounded-3xl bg-navy text-white p-7 lg:p-9 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-white/10 text-green-glow flex items-center justify-center"><Icon name="code_blocks" /></span>
            <h3 className="text-xl font-bold">DigiMabble</h3>
          </div>
          <p className="text-sm text-white/75 leading-relaxed">{t.dmIntro}</p>
          <p className="text-xs font-bold uppercase tracking-widest text-green-glow -mb-1">{t.dmCapsLabel}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-white/85">
            {["strategy", "devices", "smart_toy", "integration_instructions", "account_tree", "support_agent"].map((i, k) => (
              <li key={i} className="flex items-start gap-2.5"><Icon name={i} className="text-green-glow text-lg shrink-0" />{t.dmCaps[k]}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal as="figure" d={1} className="lg:col-span-7 rounded-3xl bg-mint p-7 lg:p-9 flex flex-col gap-5 relative overflow-hidden">
          <span className="ms ms-fill absolute right-7 top-6 !w-auto !h-auto text-[6rem] text-green/10 select-none" aria-hidden="true">format_quote</span>
          <Eyebrow icon="person">{t.founderLabel}</Eyebrow>
          <blockquote className="text-lg lg:text-xl font-semibold text-navy leading-snug relative">{t.quote}</blockquote>
          <figcaption className="mt-auto flex items-center gap-4 border-t border-green/15 pt-5">
            <span className="relative w-14 h-14 shrink-0 rounded-2xl bg-navy text-white ring-4 ring-white flex items-center justify-center font-extrabold overflow-hidden" aria-hidden="true">
              MB
            </span>
            <span>
              <span className="block font-bold text-navy">Manivannan Babu</span>
              <span className="block text-sm text-slate">{t.founderRole}</span>
            </span>
          </figcaption>
        </Reveal>
      </div>
      <Reveal as="p" className="mt-6 text-center text-lg font-bold text-navy">
        {t.brand[0]} <span className="text-green-ink">{t.brand[1]}</span>
      </Reveal>
    </section>
  );
}

export function Engagement({ t }: { t: Dict["engagement"] }) {
  return (
    <section id="engagement" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 lg:pb-24 scroll-mt-20 lg:scroll-mt-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-white border border-line shadow-[0_30px_80px_-40px_rgba(11,37,64,.35)] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-12 flex flex-col gap-5 justify-center">
          <Eyebrow icon="sell">{t.eyebrow}</Eyebrow>
          <h2 className="h2-md font-extrabold text-navy">{t.h}</h2>
          <p className="text-base text-slate leading-relaxed">{t.p}</p>
          <div className="flex flex-wrap gap-3">
            <Magnetic href="#demo" className="magnetic btn-shine group w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-green-ink text-white btn-md font-bold hover:bg-green-deep transition-colors shadow-lg shadow-green/30">
              {t.secondary} <Icon name="arrow_forward" className="text-lg group-hover:translate-x-1 transition" />
            </Magnetic>
            <a href="#demo" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-white border-2 border-navy text-navy btn-md font-bold hover:bg-navy hover:text-white transition">
              <Icon name="forum" className="text-lg" />
              {t.primary}
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 bg-mint border-t lg:border-t-0 lg:border-l border-line p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate mb-4">{t.listLabel}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-navy">
            {["apartment", "forum", "record_voice_over", "account_tree", "sync_alt", "support_agent"].map((i, k) => (
              <li key={i} className="flex items-center gap-3 rounded-xl bg-white border border-line px-4 py-3.5 hover:border-green-ink hover:-translate-y-0.5 transition">
                <span className="w-9 h-9 rounded-lg bg-green-tint text-green-ink flex items-center justify-center shrink-0"><Icon name={i} className="text-lg" /></span>
                {t.items[k]}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function FaqItem({ q, a, open }: { q: string; a: string; open?: boolean }) {
  return (
    <details className="group rounded-2xl bg-white border border-line open:border-green-ink open:shadow-lg open:shadow-green/10 transition" open={open}>
      <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-bold text-navy">
        {q}
        <span className="faq-ico w-8 h-8 rounded-full bg-mint text-green-ink flex items-center justify-center shrink-0 transition">
          <Icon name="add" />
        </span>
      </summary>
      <p className="text-sm text-slate px-5 pb-5 -mt-2 leading-relaxed">{a}</p>
    </details>
  );
}

export function Faq({ t }: { t: Dict["faq"] }) {
  return (
    <section id="faq" className="bg-mint scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="help">{t.eyebrow}</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">
            {t.support} <a href="#demo" className="font-bold text-green-ink underline underline-offset-4">{t.supportLink}</a>.
          </Reveal>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4 items-start">
          {[t.items.slice(0, 5), t.items.slice(5)].map((col, c) => (
            <div key={c} className="flex flex-col gap-3">
              {col.map(([q, a], k) => (
                <Reveal key={q} d={k % 3}>
                  <FaqItem q={q} a={a} open={c === 0 && k === 0} />
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FOOTER_HREFS = [
  ["#challenge", "#capabilities", "#how", "#integrations"],
  ["#who", "#who", "#who", "#who"],
  ["#about", "#about", "#global", "#demo"],
  ["#trust", "#", "#", "#", "#", "mailto:info@digimabble.com"],
];

export function Footer({ t }: { t: Dict["footer"] }) {
  return (
    <footer className="bg-navy text-white pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-3 lg:col-span-4 flex flex-col gap-4">
            <a href="#top" className="w-fit leading-none">
              <span className="text-2xl font-extrabold tracking-tight">GreenLane <span className="text-green-glow">AI</span></span>
              <span className="block text-xs font-semibold text-white/60 mt-1.5">Powered by DigiMabble</span>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">{t.tagline} {t.tagline2}</p>
            <a href="mailto:info@digimabble.com" className="w-fit text-sm font-bold text-green-glow hover:text-white">info@digimabble.com</a>
          </div>
          {t.cols.map(([h, links], c) => (
            <div key={h} className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-green-glow">{h}</h3>
              <ul className="flex flex-col gap-0 sm:gap-2.5 text-sm text-white/75">
                {links.map((label, k) => (
                  <li key={label}><a href={FOOTER_HREFS[c][k]} className="inline-block py-2 sm:py-0 hover:text-white transition-colors">{label}</a></li>
                ))}
                {c === 3 && (
                  <li><ConsentButton label={t.cookieSettings} /></li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex items-start gap-3 rounded-2xl border border-white/15 px-5 py-4 text-sm text-white/75">
          <Icon name="emergency" className="text-[#FFB27A] mt-0.5" />
          {t.disclaimer}
        </p>
        <p className="text-center font-extrabold leading-none tracking-tighter text-[12.5vw] lg:text-[10.5rem] whitespace-nowrap overflow-hidden select-none bg-gradient-to-b from-white/15 to-white/0 bg-clip-text text-transparent" aria-hidden="true">
          GreenLane AI
        </p>
        <div className="border-t border-white/10 pt-6 pb-16 sm:pb-0 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <span className="font-semibold text-white">{t.copyright}</span>
          <nav aria-label={t.legalLabel} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {t.legal.map((t) => (
              <a key={t} href="#" className="py-2 sm:py-0 hover:text-white">{t}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
