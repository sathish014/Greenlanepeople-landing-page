"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "next/navigation";
import { Icon } from "./ui";
import type { Dict } from "@/lib/i18n";

type Status = "idle" | "sending" | "ok" | "error";
export type LeadKind = "demo" | "contact";

export const INPUT =
  "w-full rounded-xl bg-[#F7FAF9] border border-line px-4 py-3 text-sm text-navy placeholder:text-slate/60 focus:bg-white focus:border-green-ink focus:outline-none focus:ring-4 focus:ring-green/15 transition";

/** Form state, validation and submit to /api/demo, shared by the contact section and the demo dialog. */
export function useLeadForm(kind: LeadKind, required: string[], t: Dict["demo"]) {
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const [bad, setBad] = useState<string[]>([]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    setErr("");
    if (data.get("website")) return; // honeypot
    const missing = required.filter((n) => !String(data.get(n) || "").trim());
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") || ""))) missing.push("email");
    setBad(missing);
    if (missing.length || !data.get("consent")) {
      setErr(t.errRequired);
      (f.elements.namedItem(missing[0] || "consent") as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch("/api/demo", {
        method: "POST",
        body: JSON.stringify({ ...Object.fromEntries(data), kind }),
        headers: { "Content-Type": "application/json" },
      });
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
    id: `${kind}-${name}`,
    className: `${INPUT} ${bad.includes(name) ? "field-err" : ""}`,
    "aria-invalid": bad.includes(name) || undefined,
    onInput: () => bad.includes(name) && setBad((b) => b.filter((x) => x !== name)),
  });

  return { status, err, submit, field };
}

export function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-xs font-bold text-navy/80 tracking-wide">
      {children}
    </label>
  );
}

/** Health-data warning, consent, honeypot, submit button and status lines. */
export function FormFooter({ t, kind, status, err, submit, yellow }: { t: Dict["demo"]; kind: LeadKind; status: Status; err: string; submit: string; yellow?: boolean }) {
  const { lang } = useParams<{ lang: string }>();
  return (
    <>
      <p className="sm:col-span-2 flex items-start gap-2 rounded-xl bg-[#FFF4DC] border border-[#E5C37A] px-4 py-2.5 text-xs font-semibold text-[#5B3B00]">
        <Icon name="warning" className="text-base" />
        {t.warning}
      </p>
      <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate">
        <input type="checkbox" name="consent" id={`${kind}-consent`} className="mt-0.5 w-5 h-5 shrink-0 rounded accent-[#0E7F59]" />
        <span>
          {t.consent[0]} {/* new tab, so what was typed in the form is kept */}
          <a href={`/${lang}/privacy-policy`} target="_blank" rel="noopener" className="font-bold text-green-ink underline underline-offset-2">{t.consent[1]}</a>
          {t.consent[2]}
        </span>
      </label>
      <input className="absolute -left-[9999px]" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={status === "sending"}
        className={`btn-shine sm:col-span-2 group inline-flex items-center justify-center gap-2 rounded-xl btn-lg font-bold transition-colors shadow-lg disabled:opacity-70 ${
          yellow ? "bg-[#FFC81E] text-navy hover:bg-[#F5B800] shadow-[#FFC81E]/30" : "bg-green-ink text-white hover:bg-green-deep shadow-green/30"
        }`}
      >
        {status === "sending" ? t.sending : submit}
        <Icon name="arrow_forward" className={`text-lg transition ${status === "sending" ? "translate-x-2 opacity-60" : "group-hover:translate-x-1"}`} />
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
      <p className="sm:col-span-2 text-sm font-semibold text-[#B3261E] empty:hidden" role="alert">
        {err}
      </p>
    </>
  );
}
