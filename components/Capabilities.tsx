"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Eyebrow, Icon, Illustrative, WindowBar } from "./ui";
import { Reveal, SplitHeading } from "./motion";

const TABS: [string, string, string][] = [
  ["call", "AI Voice Reception", "text-green-ink"],
  ["chat", "Patient Communication", "text-green-ink"],
  ["calendar_month", "Appointment Coordination", "text-green-ink"],
  ["smart_toy", "AI Agents", "text-purple"],
  ["sync_alt", "Integrations", "text-green-ink"],
];

const Frame = ({ children }: { children: ReactNode }) => (
  <div className="rounded-3xl bg-white border border-line shadow-[0_30px_70px_-35px_rgba(11,37,64,.4)] overflow-hidden">{children}</div>
);

const Bubble = ({ me, children }: { me?: boolean; children: ReactNode }) => (
  <div
    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${me ? "self-start rounded-tl-md bg-[#EEF2F5] text-navy" : "self-end rounded-tr-md bg-purple-tint text-[#2B1F5C]"}`}
  >
    {children}
  </div>
);

const Row = ({ tag, cls, children }: { tag: string; cls: string; children: ReactNode }) => (
  <div className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
    <span className={`tag ${cls}`}>{tag}</span>
    <span className="text-navy">{children}</span>
  </div>
);

type Panel = { title: string; desc: string; points: string[]; purple?: boolean; note?: string; visual: ReactNode };

const PANELS: Panel[] = [
  {
    title: "AI Voice Reception",
    desc: "Handles incoming patient enquiries, understands requests and starts configured workflows.",
    points: ["AI-powered incoming call handling", "Appointment request coordination", "Routine information responses", "Call routing and escalation", "Interaction records and workflow tracking"],
    visual: (
      <Frame>
        <WindowBar
          title="Live call · transcript and actions"
          right={
            <span className="ml-auto hidden sm:inline-flex items-center gap-1.5 text-green-ink whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-green pulse-dot" />
              Recording notice played
            </span>
          }
        />
        <div className="p-5 sm:p-6 flex flex-col gap-3">
          <Bubble me>Hi, I&apos;ve had chest pain since this morning.</Bubble>
          <Bubble>I&apos;m an AI assistant and can&apos;t assess symptoms. If this is an emergency, please call your local emergency number now. I&apos;m connecting you to a member of staff.</Bubble>
          <div className="grid gap-2 mt-1 text-sm">
            <Row tag="Escalated" cls="t-esc">Possible urgent symptom → staff alerted, call transferred</Row>
            <Row tag="Logged" cls="t-data">Transcript and reason saved to the audit trail</Row>
          </div>
        </div>
        <Illustrative />
      </Frame>
    ),
  },
  {
    title: "Patient Communication",
    desc: "Connect patient communication across supported channels with human handover.",
    points: ["WhatsApp, SMS and web chat", "Automated responses and enquiry management", "Communication workflows", "Human handover"],
    visual: (
      <Frame>
        <WindowBar title="Inbox · WhatsApp" />
        <div className="p-5 sm:p-6 flex flex-col gap-3">
          <Bubble me>Can I get a reminder for my check-up?</Bubble>
          <Bubble>Yes. I&apos;ll send a reminder 24 hours before. Reply STOP at any time to opt out.</Bubble>
          <div className="grid gap-2 mt-1 text-sm">
            <Row tag="Opt-in" cls="t-ok">Consent recorded</Row>
            <Row tag="Template" cls="t-ai">Approved reminder template queued</Row>
          </div>
        </div>
        <Illustrative />
      </Frame>
    ),
  },
  {
    title: "Appointment Coordination",
    desc: "Simplify routine appointment processes, with integration to supported scheduling systems.",
    points: ["Requests, booking and confirmation workflows", "Changes and cancellations", "Automated reminders", "Follow-up coordination"],
    visual: (
      <Frame>
        <WindowBar title="Workflow · Appointment request" />
        <ol className="p-5 sm:p-6 relative flex flex-col gap-2.5 text-sm">
          {[
            ["t-ai", "Request received (voice / WhatsApp)"],
            ["t-data", "Availability checked in scheduling system"],
            ["t-ok", "Slot offered and confirmed"],
            ["t-ok", "Reminder scheduled"],
            ["t-esc", "Exception → staff queue"],
          ].map(([c, t], i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5"
            >
              <span className={`tag ${c} w-7 justify-center`}>{i + 1}</span>
              <span className="text-navy">{t}</span>
            </motion.li>
          ))}
        </ol>
        <Illustrative />
      </Frame>
    ),
  },
  {
    title: "AI Agents",
    desc: "Intelligent agents coordinate defined operational tasks inside permissions that you control.",
    points: ["Understand requests, intent and context", "Trigger approved workflows only", "Manage exceptions", "Escalate tasks to healthcare teams"],
    purple: true,
    visual: (
      <Frame>
        <WindowBar title="Agent permissions" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[420px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-slate">
                <th className="px-5 py-3 font-bold">Action</th>
                <th className="px-5 py-3 font-bold">Permission</th>
                <th className="px-5 py-3 font-bold">If unsure</th>
              </tr>
            </thead>
            <tbody className="text-navy">
              {[
                ["Book / move appointment", true, "Staff queue"],
                ["Answer opening hours", true, "Staff queue"],
                ["Give clinical advice", false, "Escalate"],
                ["Change medication info", false, "Escalate"],
              ].map(([a, ok, u]) => (
                <tr key={a as string} className="border-t border-line">
                  <td className="px-5 py-3.5 font-semibold">{a}</td>
                  <td className="px-5 py-3.5"><span className={`tag ${ok ? "t-ok" : "t-esc"}`}>{ok ? "Allowed" : "Never"}</span></td>
                  <td className="px-5 py-3.5">{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Illustrative className="px-6 py-4" />
      </Frame>
    ),
  },
  {
    title: "Healthcare Integrations",
    desc: "Connect GreenLane AI with supported healthcare software and technology environments.",
    points: ["Appointment and scheduling integrations", "CRM and operational system connectivity", "API-based integration and configurable data exchange", "Connected workflow orchestration"],
    note: "Specific compatibility depends on the system, available interfaces, permissions and integration scope — confirmed during discovery.",
    visual: (
      <Frame>
        <WindowBar title="Integration architecture" />
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
          <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 sm:gap-2.5 min-w-0">
            {[["call", "Voice"], ["chat", "WhatsApp / SMS"], ["language", "Web chat"]].map(([i, t]) => (
              <span key={t} className="rounded-xl bg-green-tint border border-green/30 px-2 sm:px-3 py-2.5 text-[11px] sm:text-sm font-bold text-navy flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-2 leading-tight">
                <Icon name={i} className="text-green-ink text-base" />
                {t}
              </span>
            ))}
          </div>
          <div className="relative w-full sm:w-36 rounded-2xl bg-navy text-white p-3 sm:p-4 text-center flex flex-col gap-1.5 shadow-xl">
            <span className="absolute left-1/2 -top-3 h-3 w-0.5 sm:h-0.5 sm:w-5 sm:-left-5 sm:top-1/2 bg-purple/70" />
            <span className="absolute left-1/2 -bottom-3 h-3 w-0.5 sm:h-0.5 sm:w-5 sm:left-auto sm:-right-5 sm:top-1/2 bg-purple/70" />
            <span className="text-xs sm:text-sm font-extrabold">GreenLane AI</span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-[#B7A7F0]">Agents · Rules</span>
            <span className="text-[10px] sm:text-[11px] font-semibold text-[#7FE0BC]">Audit · Escalation</span>
          </div>
          <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 sm:gap-2.5 min-w-0">
            {[["event", "Scheduling system"], ["folder_shared", "Patient records*"], ["contacts", "CRM"]].map(([i, t]) => (
              <span key={t} className="rounded-xl bg-teal-tint border border-teal/30 px-2 sm:px-3 py-2.5 text-[11px] sm:text-sm font-bold text-navy flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-2 leading-tight">
                <Icon name={i} className="text-[#13716C] text-base" />
                {t}
              </span>
            ))}
          </div>
        </div>
        <p className="px-6 pb-4 text-[11px] text-slate">* Only where a verified integration exists. Illustrative architecture.</p>
      </Frame>
    ),
  },
];

export default function Capabilities() {
  const [tab, setTab] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<number>).detail);
    window.addEventListener("gl:open-tab", on);
    const raf = window.location.hash === "#integrations" ? requestAnimationFrame(() => setTab(4)) : 0;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("gl:open-tab", on);
    };
  }, []);

  // keep the selected tab visible in the horizontally scrolling tab bar (mobile)
  useEffect(() => {
    const b = btns.current[tab], bar = b?.parentElement;
    if (b && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
    }
  }, [tab]);

  const onKey = (i: number) => (e: KeyboardEvent) => {
    const n = { ArrowRight: (i + 1) % TABS.length, ArrowLeft: (i - 1 + TABS.length) % TABS.length, Home: 0, End: TABS.length - 1 }[e.key];
    if (n !== undefined) {
      e.preventDefault();
      setTab(n);
      btns.current[n]?.focus();
    }
  };

  const p = PANELS[tab];

  return (
    <section id="capabilities" className="py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <header className="sec-head">
          <div className="flex flex-col gap-4 lg:max-w-[47rem]">
            <Reveal as="span"><Eyebrow icon="widgets">Platform capabilities</Eyebrow></Reveal>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={["Everything Healthcare Teams Need to", { t: "Coordinate Everyday Operations", c: "text-green-ink" }]} />
          </div>
          <Reveal as="p" className="text-base text-slate max-w-md">See how GreenLane workflows work in practice. Views are illustrative and use synthetic data.</Reveal>
        </header>

        <span id="integrations" className="block relative -top-28" aria-hidden="true" />
        <Reveal>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Product demonstrations">
            {TABS.map(([i, t, c], k) => (
              <button
                key={t}
                ref={(el) => { btns.current[k] = el; }}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-controls={`panel-${k}`}
                aria-selected={tab === k}
                tabIndex={tab === k ? 0 : -1}
                onClick={() => setTab(k)}
                onKeyDown={onKey(k)}
                className="tab-btn shrink-0 inline-flex items-center gap-2 rounded-xl border border-line bg-white min-h-[44px] px-4 text-sm font-bold text-navy transition hover:border-navy"
              >
                <Icon name={i} className={c} />
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 rounded-[2rem] bg-mint border border-line p-4 sm:p-8 lg:p-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              role="tabpanel"
              id={`panel-${tab}`}
              aria-labelledby={`tab-${tab}`}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 flex flex-col gap-4 px-1 sm:px-0">
                <h3 className="text-2xl lg:text-3xl font-extrabold text-navy">{p.title}</h3>
                <p className="text-slate">{p.desc}</p>
                <ul className="flex flex-col gap-2.5 text-sm font-semibold text-navy">
                  {p.points.map((pt, i) => (
                    <motion.li key={pt} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }} className="flex items-center gap-2.5">
                      <Icon name="check_circle" fill className={p.purple ? "text-purple" : "text-green-ink"} />
                      {pt}
                    </motion.li>
                  ))}
                </ul>
                {p.note && <p className="text-xs text-slate">{p.note}</p>}
              </div>
              <motion.div
                className="lg:col-span-7 min-w-0"
                initial={{ rotateY: -8, rotateX: 4, opacity: 0 }}
                animate={{ rotateY: 0, rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ transformPerspective: 1200 }}
              >
                {p.visual}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {[
            ["notifications_active", "Patient Engagement", "Pre-visit communication, routine reminders, follow-up and information requests through configurable engagement workflows."],
            ["account_tree", "Workflow Automation", "Multi-step, rules-based workflows with cross-channel coordination, triggers, notifications and exception management."],
          ].map(([i, t, d], k) => (
            <Reveal as="article" tilt d={k} key={t} className="tilt hover-ring ring-grad rounded-3xl bg-white border border-line p-6 flex gap-4">
              <span className="pop w-12 h-12 rounded-2xl bg-green-tint text-green-ink flex items-center justify-center shrink-0">
                <Icon name={i} className="text-2xl" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{t}</h3>
                <p className="text-sm text-slate leading-relaxed mt-1">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
