"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { Eyebrow, Icon } from "./ui";
import Lazy3D from "./three/Lazy3D";

const FIELD = "rounded-xl bg-white px-4 py-3 text-sm text-navy w-full";
type Status = "idle" | "sending" | "ok" | "error";

export default function DemoCTA() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const [bad, setBad] = useState<string[]>([]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    setErr("");
    if (data.get("website")) return; // honeypot
    const missing = ["name", "org", "country"].filter((n) => !String(data.get(n) || "").trim());
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") || ""))) missing.push("email");
    setBad(missing);
    if (missing.length || !data.get("consent")) {
      setErr("Please complete the required fields and accept the consent box.");
      (f.elements.namedItem(missing[0] || "consent") as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch("/api/demo", { method: "POST", body: JSON.stringify(Object.fromEntries(data)), headers: { "Content-Type": "application/json" } });
      if (!r.ok) throw new Error();
      setStatus("ok");
      f.reset();
    } catch {
      setStatus("error");
      setErr("Sorry, something went wrong. Please email info@digimabble.com.");
    }
  };

  const field = (name: string) => ({
    name,
    className: `${FIELD} ${bad.includes(name) ? "field-err" : ""}`,
    "aria-invalid": bad.includes(name) || undefined,
    onInput: () => bad.includes(name) && setBad((b) => b.filter((x) => x !== name)),
  });

  return (
    <section id="demo" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-navy text-white grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="absolute -left-40 -top-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(22,163,106,.25),transparent)" }} aria-hidden="true" />
        <div className="absolute -right-20 -bottom-20 w-[460px] h-[460px] rounded-full" style={{ background: "radial-gradient(closest-side,rgba(22,163,106,.12),transparent)" }} aria-hidden="true" />
        {/* 3D AI core, decorative */}
        <Lazy3D kind="core" className="hidden lg:block absolute left-[18%] -bottom-24 w-[380px] h-[380px] opacity-40" />
        <div className="relative lg:col-span-5 p-6 sm:p-8 lg:p-12 flex flex-col gap-6 lg:self-center">
          <Eyebrow dark icon="event_available">Get started</Eyebrow>
          <h2 className="h2-md font-extrabold">
            Let&apos;s Build More <span className="text-[#7FE0BC]">Connected Healthcare Operations</span>
          </h2>
          <p className="text-base text-white/80 leading-relaxed">
            Discover how GreenLane AI can help your organisation connect communication, automate everyday workflows and coordinate patient interactions.
          </p>
          <ul className="flex flex-col gap-2.5 text-sm font-semibold">
            <li className="flex items-center gap-2.5"><Icon name="forum" className="text-[#7FE0BC]" />Start with a conversation</li>
            <li className="flex items-center gap-2.5"><Icon name="explore" className="text-[#7FE0BC]" />Explore the platform</li>
            <li className="flex items-start gap-2.5"><Icon name="auto_awesome" className="text-[#7FE0BC]" />Identify where intelligent automation can make a difference</li>
          </ul>
          <a href="mailto:info@digimabble.com" className="self-start inline-flex items-center gap-2 rounded-xl bg-white/10 btn-sm font-bold hover:bg-white/20 transition-colors">
            <Icon name="mail" className="text-base" />
            info@digimabble.com
          </a>
        </div>
        <div className="relative lg:col-span-7 p-3 sm:p-6 lg:p-8 lg:self-center">
          <form
            ref={formRef}
            onSubmit={submit}
            noValidate
            className="relative rounded-[1.6rem] sm:rounded-[2rem] bg-white text-navy p-5 sm:p-8 lg:p-10 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,.5)]"
          >
            <h3 className="sm:col-span-2 text-2xl font-extrabold">Book a Live Demo</h3>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">Full name *</span><input {...field("name")} autoComplete="name" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">Work email *</span><input {...field("email")} type="email" autoComplete="email" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">Organisation *</span><input {...field("org")} autoComplete="organization" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">Role</span><input {...field("role")} autoComplete="organization-title" /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">Country *</span><input {...field("country")} autoComplete="country-name" required /></label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate">Organisation type</span>
              <select name="type" className={FIELD}>
                <option>Hospital / group</option><option>Clinic</option><option>Dental practice</option><option>Diagnostic / lab</option><option>Other</option>
              </select>
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate">What would you like to improve?</span>
              <textarea name="message" rows={3} className={`${FIELD} resize-y`} />
            </label>
            <p className="sm:col-span-2 flex items-start gap-2 rounded-xl bg-[#FFF4DC] border border-[#E5C37A] px-4 py-3 text-xs font-semibold text-[#5B3B00]">
              <Icon name="warning" className="text-base" />
              Do not include patient or health information in this form.
            </p>
            <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate">
              <input type="checkbox" name="consent" className="mt-0.5 w-5 h-5 shrink-0 rounded" />
              <span>I agree to be contacted about this request. See the <a href="#" className="font-bold text-green-ink underline underline-offset-2">Privacy Policy</a>.</span>
            </label>
            <input className="absolute -left-[9999px]" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === "sending"}
              className="btn-shine sm:col-span-2 group inline-flex items-center justify-center gap-2 rounded-xl bg-green-ink text-white btn-lg font-bold hover:bg-[#0B6A4A] transition-colors shadow-lg shadow-green/30 disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Book a Live Demo"}
              <Icon name="send" className={`text-lg transition ${status === "sending" ? "translate-x-2 -translate-y-1 opacity-60" : "group-hover:translate-x-1"}`} />
            </motion.button>
            <AnimatePresence>
              {status === "ok" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="sm:col-span-2 rounded-xl bg-green-tint text-green-ink text-sm font-bold text-center py-3 px-4 flex items-center justify-center gap-2"
                >
                  <Icon name="check_circle" fill />
                  Thank you. We have received your request and will reply within one business day.
                </motion.p>
              )}
            </AnimatePresence>
            <p className="sm:col-span-2 text-sm font-semibold text-[#B3261E] empty:hidden" role="alert">{err}</p>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
