import { CHANNELS, FAQ, IMPL, TRUST, WHO } from "@/lib/content";
import { CARD, Eyebrow, Icon } from "./ui";
import { Magnetic, Reveal, SplitHeading } from "./motion";
import Lazy3D from "./three/Lazy3D";
import ConsentButton from "./ConsentButton";

export function ChannelStrip() {
  const row = (hidden?: boolean) => (
    <div className="flex gap-4" aria-hidden={hidden || undefined}>
      {CHANNELS.map(([i, t]) => (
        <span key={t} className="inline-flex items-center gap-2.5 rounded-2xl bg-white border border-line pl-2 pr-5 py-2 shadow-sm whitespace-nowrap">
          <span className={`w-9 h-9 rounded-xl ${i === "smart_toy" ? "bg-purple-tint text-purple" : "bg-green-tint text-green-ink"} flex items-center justify-center`}>
            <Icon name={i} />
          </span>
          <span className="text-sm font-bold text-navy">{t}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="py-10 border-y border-line bg-white" aria-label="Channels and workflows GreenLane connects">
      <p className="text-center text-xs font-bold uppercase tracking-[.2em] text-slate mb-5">Connected channels and workflows</p>
      <div className="relative overflow-hidden marquee-mask">
        <div className="marquee-track flex w-max gap-4">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

export function WhoWeServe() {
  return (
    <section id="who" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20">
      <header className="sec-head">
        <div className="flex flex-col gap-4 lg:max-w-[47rem]">
          <Reveal as="span"><Eyebrow icon="groups">Who we serve</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold text-navy" parts={["Built for Healthcare Organisations", { t: "of Every Size", c: "text-green-ink" }]} />
        </div>
        <Reveal as="p" className="text-base text-slate max-w-md">
          Whether you manage one clinic or multiple locations, GreenLane AI is configured around your operational requirements and supported integrations.
        </Reveal>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WHO.map(([i, t, d], k) => (
          <Reveal
            as="a"
            href="#demo"
            d={k % 3}
            key={t}
            className="group rounded-2xl bg-white border border-line p-5 flex items-center gap-4 hover:border-green-ink hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(14,127,89,.45)] transition-[border-color,box-shadow,translate] duration-300"
          >
            <span className="w-12 h-12 rounded-xl bg-green-tint text-green-ink flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Icon name={i} />
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-navy">{t}</span>
              <span className="block text-sm text-slate">{d}</span>
            </span>
            <Icon name="arrow_forward" className="ml-auto text-slate/40 group-hover:text-green-ink group-hover:translate-x-1 transition" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function GlobalTrust() {
  return (
    <section id="global" className="relative bg-navy text-white overflow-hidden scroll-mt-20">
      <div
        className="absolute inset-0 opacity-[.08]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px" }}
        aria-hidden="true"
      />
      <div className="absolute -left-48 -top-24 w-[640px] h-[640px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(22,163,106,.22),transparent)" }} aria-hidden="true" />
      <div className="absolute -right-24 top-24 w-[680px] h-[680px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(32,183,176,.12),transparent)" }} aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <Reveal as="span"><Eyebrow dark icon="public">Global healthcare platform</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold" parts={["One Intelligent Platform.", { t: "Configurable Across Markets.", c: "text-[#7FE0BC]" }]} />
          <Reveal as="p" className="text-base text-white/75 leading-relaxed max-w-lg">
            Healthcare systems, languages, regulations and technology environments differ by country. GreenLane AI supports market-specific configuration on a common
            platform foundation.
          </Reveal>
          <div className="flex flex-col gap-3">
            {[
              ["EU", "Europe", "Configurable workflows, data-handling aligned with applicable European requirements, and integrations with supported systems. Deployment terms are documented per customer."],
              ["IN", "India", "Configurable communication, appointment coordination and workflow automation for hospitals, clinics and networks, with obligations mapped to India's data protection framework."],
              ["", "Global markets", "Configurable workflows, channels, languages and integrations for international organisations, subject to local requirements."],
            ].map(([code, t, d], k) => (
              <Reveal key={t} d={k} className="glass-dark rounded-2xl p-5 flex gap-4 hover:bg-white/[.09] transition-colors">
                <span className="w-11 h-11 rounded-xl bg-white/10 text-[#7FE0BC] flex items-center justify-center shrink-0 font-extrabold text-sm">
                  {code || <Icon name="travel_explore" />}
                </span>
                <div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="text-sm text-white/70 mt-1">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="text-base font-bold text-[#7FE0BC]">Local flexibility. Connected technology. One intelligent platform.</Reveal>
        </div>
        <div className="lg:col-span-6 relative h-[340px] sm:h-[520px]">
          <Lazy3D
            kind="globe"
            className="absolute inset-0"
            fallback={<div className="absolute inset-[15%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#20B7B0,#16A36A_45%,#7654D6_100%)] opacity-60" />}
          />
          <div className="glass-dark absolute left-0 bottom-6 rounded-2xl px-4 py-3 text-xs backdrop-blur-md">
            <p className="font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green pulse-dot" />
              Belgium · Estonia · India
            </p>
            <p className="text-white/60 mt-0.5">Product &amp; engineering teams</p>
          </div>
        </div>
      </div>

      <div id="trust" className="relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <header className="sec-head">
            <div className="flex flex-col gap-4 lg:max-w-[47rem]">
              <Reveal as="span"><Eyebrow dark icon="shield_lock">Responsible AI, privacy &amp; security</Eyebrow></Reveal>
              <SplitHeading className="h2-xl font-extrabold" parts={["Intelligent Automation.", { t: "Human Accountability.", c: "text-[#7FE0BC]" }]} />
            </div>
            <Reveal as="p" className="text-base text-white/70 max-w-md">
              Healthcare needs technology that respects patient privacy, professional responsibility and operational security. GreenLane AI supports healthcare
              teams through controlled automation and defined human oversight.
            </Reveal>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRUST.map(([i, t, d], k) => (
              <Reveal
                as="article"
                tilt
                key={t}
                d={k % 3}
                className="glass-dark rounded-3xl p-5 sm:p-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 sm:flex sm:flex-col sm:gap-3 hover:bg-white/[.09] transition-colors"
              >
                <span className={`row-span-2 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${k === 0 ? "bg-purple/30 text-[#C9BBF5]" : "bg-white/10 text-[#7FE0BC]"} flex items-center justify-center`}>
                  <Icon name={i} />
                </span>
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 rounded-2xl glass-dark px-6 py-5">
            <p className="text-sm text-white/70 max-w-2xl">Actual controls, contractual responsibilities and deployment arrangements are documented for each implementation.</p>
            <Magnetic href="#demo" className="magnetic btn-shine shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-green text-navy btn-md font-bold hover:bg-[#2BB783] transition-colors">
              Request security documentation <Icon name="description" className="text-lg" />
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Implementation() {
  return (
    <section id="implementation" className="bg-mint py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="rocket_launch">Implementation</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={["From Your First Workflow to", { t: "Connected Healthcare Operations", c: "text-green-ink" }]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">Start with one operational challenge. Expand as your organisation grows.</Reveal>
        </header>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {IMPL.map(([i, t, d], k) => (
            <Reveal as="article" tilt key={t} d={k % 3} className={`${CARD} relative overflow-hidden`}>
              <span className="absolute right-4 top-2 sm:right-5 sm:top-3 text-4xl sm:text-6xl font-extrabold text-mint select-none" aria-hidden="true">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className={`pop relative row-span-2 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${k === 5 ? "bg-green-ink" : "bg-navy"} text-white flex items-center justify-center`}>
                <Icon name={i} />
              </span>
              <h3 className="relative text-lg font-bold text-navy">{t}</h3>
              <p className="relative text-sm text-slate leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20">
      <header className="sec-head">
        <div className="flex flex-col gap-4 lg:max-w-[47rem]">
          <Reveal as="span"><Eyebrow icon="info">About GreenLane AI</Eyebrow></Reveal>
          <SplitHeading className="h2-xl font-extrabold text-navy" parts={["Technology That Gives Healthcare Teams", { t: "More Time for Care", c: "text-green-ink" }]} />
        </div>
        <Reveal as="p" className="text-base text-slate max-w-md">
          GreenLane AI is a healthcare-focused platform developed by DigiMabble, combining software engineering, AI, automation and digital transformation to improve
          how healthcare organisations communicate, coordinate and operate.
        </Reveal>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-5 rounded-3xl bg-navy text-white p-7 lg:p-9 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-white/10 text-[#7FE0BC] flex items-center justify-center"><Icon name="code_blocks" /></span>
            <h3 className="text-xl font-bold">DigiMabble</h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-white/85">
            {[
              ["strategy", "Digital strategy and product development"],
              ["devices", "Web and mobile applications"],
              ["smart_toy", "AI solutions and intelligent agents"],
              ["integration_instructions", "Software engineering and integrations"],
              ["account_tree", "Workflow automation"],
              ["support_agent", "Technology implementation and support"],
            ].map(([i, t]) => (
              <li key={t} className="flex items-center gap-2.5"><Icon name={i} className="text-[#7FE0BC] text-lg" />{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal as="figure" d={1} className="lg:col-span-7 rounded-3xl bg-mint p-7 lg:p-9 flex flex-col gap-5 relative overflow-hidden">
          <span className="ms ms-fill absolute right-7 top-6 !w-auto !h-auto text-[6rem] text-green/10 select-none" aria-hidden="true">format_quote</span>
          <Eyebrow icon="person">From our founder</Eyebrow>
          <blockquote className="text-lg lg:text-xl font-semibold text-navy leading-snug relative">
            I founded GreenLane AI with one mission: to help healthcare providers spend less time on administrative tasks and more time caring for patients. AI should
            enhance healthcare teams — not replace them — by automating repetitive communication while keeping clinicians in control.
          </blockquote>
          <figcaption className="mt-auto flex items-center gap-4 border-t border-green/15 pt-5">
            <span className="relative w-14 h-14 shrink-0 rounded-2xl bg-navy text-white ring-4 ring-white flex items-center justify-center font-extrabold overflow-hidden" aria-hidden="true">
              MB
            </span>
            <span>
              <span className="block font-bold text-navy">Manivannan Babu</span>
              <span className="block text-sm text-slate">Founder &amp; CEO, GreenLane AI · Founder of DigiMabble</span>
            </span>
          </figcaption>
        </Reveal>
      </div>
      <Reveal as="p" className="mt-6 text-center text-lg font-bold text-navy">
        DigiMabble builds the technology. <span className="text-green-ink">GreenLane AI makes healthcare operations intelligent.</span>
      </Reveal>
    </section>
  );
}

export function Engagement() {
  return (
    <section id="engagement" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 lg:pb-24 scroll-mt-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-white border border-line shadow-[0_30px_80px_-40px_rgba(11,37,64,.35)] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-12 flex flex-col gap-5 justify-center">
          <Eyebrow icon="sell">Engagement and pricing</Eyebrow>
          <h2 className="h2-md font-extrabold text-navy">A Solution Configured Around Your Healthcare Organisation</h2>
          <p className="text-base text-slate leading-relaxed">Every organisation has different workflows, systems and volumes. We tailor the engagement around what you need.</p>
          <div className="flex flex-wrap gap-3">
            <Magnetic href="#demo" className="magnetic btn-shine w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl bg-green-ink text-white btn-md font-bold hover:bg-[#0B6A4A] transition-colors shadow-lg shadow-green/30">
              Discuss Your Requirements <Icon name="arrow_forward" className="text-lg" />
            </Magnetic>
            <a href="#demo" className="w-full sm:w-auto justify-center inline-flex items-center gap-2 rounded-xl border-2 border-navy text-navy btn-md font-bold hover:bg-navy hover:text-white transition">
              Book a Live Demo
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 bg-mint border-t lg:border-t-0 lg:border-l border-line p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate mb-4">We tailor the engagement based on</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-navy">
            {[
              ["apartment", "Organisation size and locations"],
              ["forum", "Communication channels"],
              ["record_voice_over", "AI voice and messaging requirements"],
              ["account_tree", "Workflow automation requirements"],
              ["sync_alt", "Healthcare system integrations"],
              ["support_agent", "Deployment and support requirements"],
            ].map(([i, t]) => (
              <li key={t} className="flex items-center gap-3 rounded-xl bg-white border border-line px-4 py-3.5 hover:border-green-ink hover:-translate-y-0.5 transition">
                <span className="w-9 h-9 rounded-lg bg-green-tint text-green-ink flex items-center justify-center shrink-0"><Icon name={i} className="text-lg" /></span>
                {t}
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

export function Faq() {
  return (
    <section id="faq" className="bg-mint scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="help">FAQ</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={["Frequently Asked Questions"]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">
            Still have a question? <a href="#demo" className="font-bold text-green-ink underline underline-offset-4">Talk to our team</a>.
          </Reveal>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4 items-start">
          {[FAQ.slice(0, 5), FAQ.slice(5)].map((col, c) => (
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

export function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Platform", [["#platform", "Why GreenLane"], ["#capabilities", "Capabilities"], ["#how", "How it works"], ["#integrations", "Healthcare integrations"]]],
    ["Solutions", [["#who", "Hospitals"], ["#who", "Clinics"], ["#who", "Dental practices"], ["#who", "Healthcare groups"]]],
    ["Company", [["#about", "About GreenLane"], ["#about", "DigiMabble"], ["#global", "Europe, India, Global"], ["#demo", "Contact"]]],
    ["Trust & Legal", [["#trust", "Trust & Security"], ["#", "Privacy Policy"], ["#", "Terms of Use"], ["#", "Cookie Policy"], ["#", "Accessibility"], ["mailto:info@digimabble.com", "Data Protection Contact"]]],
  ];
  return (
    <footer className="bg-navy text-white pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-3 lg:col-span-4 flex flex-col gap-4">
            <a href="#top" className="w-fit leading-none">
              <span className="text-2xl font-extrabold tracking-tight">GreenLane <span className="text-[#7FE0BC]">AI</span></span>
              <span className="block text-xs font-semibold text-white/60 mt-1.5">Powered by DigiMabble</span>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">The Intelligent AI Platform for Connected Healthcare. Connect people. Automate workflows. Coordinate healthcare.</p>
            <a href="mailto:info@digimabble.com" className="w-fit text-sm font-bold text-[#7FE0BC] hover:text-white">info@digimabble.com</a>
          </div>
          {cols.map(([h, links]) => (
            <div key={h} className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#7FE0BC]">{h}</h3>
              <ul className="flex flex-col gap-0 sm:gap-2.5 text-sm text-white/75">
                {links.map(([href, t]) => (
                  <li key={t}><a href={href} className="inline-block py-2 sm:py-0 hover:text-white transition-colors">{t}</a></li>
                ))}
                {h === "Trust & Legal" && (
                  <li><ConsentButton /></li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p className="flex items-start gap-3 rounded-2xl border border-white/15 px-5 py-4 text-sm text-white/75">
          <Icon name="emergency" className="text-[#FFB27A] mt-0.5" />
          GreenLane AI is a business platform for healthcare organisations. It is not an emergency service. If you or someone else needs urgent medical help, contact
          your local emergency number.
        </p>
        <p className="text-center font-extrabold leading-none tracking-tighter text-[12.5vw] lg:text-[10.5rem] whitespace-nowrap overflow-hidden select-none bg-gradient-to-b from-white/15 to-white/0 bg-clip-text text-transparent" aria-hidden="true">
          GreenLane AI
        </p>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <span className="font-semibold text-white">© 2026 GreenLane AI. Powered by DigiMabble.</span>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {["Privacy", "Terms", "Cookies", "Accessibility"].map((t) => (
              <a key={t} href="#" className="py-2 sm:py-0 hover:text-white">{t}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
