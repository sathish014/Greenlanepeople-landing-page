"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { Eyebrow, Icon } from "./ui";
import Lazy3D from "./three/Lazy3D";
import type { Dict } from "@/lib/i18n";

const FIELD = "rounded-xl bg-white px-4 py-3 text-sm text-navy w-full";
type Status = "idle" | "sending" | "ok" | "error";

export default function DemoCTA({ t }: { t: Dict["demo"] }) {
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
      setErr(t.errRequired);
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
      setErr(t.errNetwork);
    }
  };

  const field = (name: string) => ({
    name,
    className: `${FIELD} ${bad.includes(name) ? "field-err" : ""}`,
    "aria-invalid": bad.includes(name) || undefined,
    onInput: () => bad.includes(name) && setBad((b) => b.filter((x) => x !== name)),
  });

  return (
    <section id="demo" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-24">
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
          <Eyebrow dark icon="event_available">{t.eyebrow}</Eyebrow>
          <h2 className="h2-md font-extrabold">
            {t.h[0]} <span className="text-green-glow">{t.h[1]}</span>
          </h2>
          <p className="text-base text-white/80 leading-relaxed">
            {t.p}
          </p>
          <ul className="flex flex-col gap-2.5 text-sm font-semibold">
            <li className="flex items-center gap-2.5"><Icon name="forum" className="text-green-glow" />{t.points[0]}</li>
            <li className="flex items-center gap-2.5"><Icon name="explore" className="text-green-glow" />{t.points[1]}</li>
            <li className="flex items-start gap-2.5"><Icon name="auto_awesome" className="text-green-glow" />{t.points[2]}</li>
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
            <h3 className="sm:col-span-2 text-2xl font-extrabold">{t.formTitle}</h3>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">{t.name}</span><input {...field("name")} maxLength={120} autoComplete="name" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">{t.email}</span><input {...field("email")} maxLength={254} type="email" autoComplete="email" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">{t.org}</span><input {...field("org")} maxLength={160} autoComplete="organization" required /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">{t.role}</span><input {...field("role")} maxLength={120} autoComplete="organization-title" /></label>
            <label className="flex flex-col gap-1.5"><span className="text-xs font-bold text-slate">{t.country}</span><input {...field("country")} maxLength={80} autoComplete="country-name" required /></label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate">{t.type}</span>
              <select name="type" className={FIELD}>
                {t.typeOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate">{t.improve}</span>
              <textarea name="message" rows={3} maxLength={2000} className={`${FIELD} resize-y`} />
            </label>
            <p className="sm:col-span-2 flex items-start gap-2 rounded-xl bg-[#FFF4DC] border border-[#E5C37A] px-4 py-3 text-xs font-semibold text-[#5B3B00]">
              <Icon name="warning" className="text-base" />
              {t.warning}
            </p>
            <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate">
              <input type="checkbox" name="consent" className="mt-0.5 w-5 h-5 shrink-0 rounded" />
              <span>{t.consent[0]} <a href="#" className="font-bold text-green-ink underline underline-offset-2">{t.consent[1]}</a>{t.consent[2]}</span>
            </label>
            <input className="absolute -left-[9999px]" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status === "sending"}
              className="btn-shine sm:col-span-2 group inline-flex items-center justify-center gap-2 rounded-xl bg-green-ink text-white btn-lg font-bold hover:bg-green-deep transition-colors shadow-lg shadow-green/30 disabled:opacity-70"
            >
              {status === "sending" ? t.sending : t.submit}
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
                  {t.success}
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
