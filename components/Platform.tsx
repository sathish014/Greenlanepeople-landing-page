import { CARD, Eyebrow, Icon } from "./ui";
import { Reveal, SplitHeading } from "./motion";
import Lazy3D from "./three/Lazy3D";

const SMALL: [string, string, string, string][] = [
  ["forum", "Connected Communication", "Bring voice, WhatsApp, SMS and web chat into coordinated workflows.", "bg-green-tint text-green-ink"],
  ["settings_suggest", "Intelligent Automation", "Automate defined administrative and operational processes.", "bg-green-tint text-green-ink"],
  ["sync_alt", "Healthcare Integrations", "Connect with supported healthcare systems and existing technology environments.", "bg-teal-tint text-[#13716C]"],
  ["diversity_3", "Human Collaboration", "Keep healthcare professionals involved in sensitive, complex and exceptional situations.", "bg-green-tint text-green-ink"],
];

export default function Platform() {
  return (
    <section id="platform" className="bg-mint scroll-mt-20 relative overflow-hidden">
      <div className="absolute inset-0 dots-bg" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="hub">The GreenLane solution</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={["One Intelligent Platform.", { t: "Connected Healthcare Operations.", c: "text-green-ink" }]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">
            GreenLane AI brings communication, AI agents, workflow automation and healthcare integrations together — connecting existing processes, automating
            defined tasks and coordinating interactions across patients, staff and systems.
          </Reveal>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Reveal as="article" tilt className="sm:col-span-2 lg:row-span-2 relative rounded-3xl bg-navy text-white p-6 lg:p-8 flex flex-col gap-3 overflow-hidden min-h-[420px]">
            <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full" style={{ background: "radial-gradient(closest-side,rgba(118,84,214,.35),transparent)" }} aria-hidden="true" />
            {/* 3D AI core */}
            <Lazy3D kind="core" className="absolute -right-10 -top-12 w-56 h-56 sm:w-72 sm:h-72 sm:-right-6 sm:-top-10 opacity-90" />
            <span className="pop relative w-12 h-12 rounded-2xl bg-purple text-white flex items-center justify-center">
              <Icon name="neurology" className="text-2xl" />
            </span>
            <h3 className="relative text-2xl font-bold">AI Intelligence</h3>
            <p className="relative text-sm text-white/75 leading-relaxed max-w-[15rem] sm:max-w-xs">Understand requests, identify intent and coordinate appropriate actions.</p>
            <div className="relative mt-auto pt-6 flex flex-col gap-3" aria-hidden="true">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-white/10 text-[#7FE0BC] flex items-center justify-center"><Icon name="groups" /></span>
                <span className="text-sm font-semibold">Patient request</span>
                <span className="ml-auto flex flex-wrap justify-end gap-1.5">
                  {["Voice", "WhatsApp", "SMS", "Web chat"].map((c) => (
                    <span key={c} className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold">{c}</span>
                  ))}
                </span>
              </div>
              <div className="ml-5 h-7 w-0.5 flow-line" />
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 p-3 backdrop-blur-sm">
                <span className="w-11 h-11 rounded-xl bg-purple flex items-center justify-center shrink-0"><Icon name="auto_awesome" fill /></span>
                <span className="text-sm font-bold">Intent · rules · permissions</span>
                <span className="ml-auto text-[11px] font-semibold text-white/70 hidden sm:inline">Understand → Determine</span>
              </div>
              <div className="ml-5 h-7 w-0.5 flow-line" />
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-green-ink flex items-center justify-center shrink-0"><Icon name="task_alt" /></span>
                <span className="text-sm font-semibold">Approved action or staff handover</span>
              </div>
            </div>
          </Reveal>
          {SMALL.map(([i, t, d, c], k) => (
            <Reveal as="article" tilt d={(k % 2) + 1} key={t} className={CARD}>
              <span className={`pop row-span-2 w-12 h-12 rounded-2xl ${c} flex items-center justify-center`}>
                <Icon name={i} className="text-2xl" />
              </span>
              <h3 className="text-lg font-bold text-navy">{t}</h3>
              <p className="text-sm text-slate leading-relaxed">{d}</p>
            </Reveal>
          ))}
          <Reveal as="article" tilt d={3} className="tilt hover-ring ring-grad sm:col-span-2 lg:col-span-4 rounded-3xl bg-white border border-line p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="pop w-12 h-12 rounded-2xl bg-teal-tint text-[#13716C] flex items-center justify-center shrink-0">
              <Icon name="insights" className="text-2xl" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-navy">Operational Intelligence</h3>
              <p className="text-sm text-slate leading-relaxed">Monitor workflow activity and improve operational performance.</p>
            </div>
            <div className="sm:ml-auto flex items-end gap-1.5 h-12 w-full sm:w-56" aria-hidden="true">
              {[["bg-green/70", "45%"], ["bg-teal/70", "70%"], ["bg-green/70", "90%"], ["bg-purple/60", "60%"], ["bg-teal/70", "80%"], ["bg-green/70", "100%"], ["bg-purple/60", "55%"]].map(([c, h], i) => (
                <span key={i} className={`flex-1 rounded-t-md ${c} hero-bar`} style={{ height: h }} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
