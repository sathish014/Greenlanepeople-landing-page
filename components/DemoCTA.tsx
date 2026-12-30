"use client";

import { motion } from "motion/react";
import { Eyebrow, Icon } from "./ui";
import { Rail } from "./Rail";
import { SplitHeading } from "./motion";
import { FormFooter, Label, useLeadForm } from "./LeadForm";
import type { Dict } from "@/lib/i18n";

const OFFICES = [
  { k: "belgium", flag: "BE", lines: ["Avenue Eiffel 8, 1300 Wavre, Belgium"] },
  { k: "estonia", flag: "EE", lines: ["Tartu mnt 67/1, 10115 Tallinn, Estonia"] },
  { k: "india", flag: "IN", lines: ["No.66/19, 8th street, Gopalapuram, Gandhinagar", "Vellore - 632 006, Tamil Nadu, India"] },
] as const;
const PHONES = [
  ["BE", "+32 467 85 99 60", "+32467859960"],
  ["IN", "+91 81970 17799", "+918197017799"],
] as const;

/** Get started: contact details and offices on the left, a contact form on the right. */
export default function DemoCTA({ t }: { t: Dict["demo"] }) {
  const { status, err, submit, field } = useLeadForm("contact", ["name", "message"], t);

  return (
    <section id="demo" className="relative overflow-hidden scroll-mt-20 lg:scroll-mt-24">
      {/* No-JS fallback target for "Book a demo" links */}
      <span id="book-demo" className="absolute top-0" aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-mint to-white" />
        <div className="absolute -left-40 top-20 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(22,163,106,0.16),transparent)]" />
        <div className="absolute -right-40 bottom-0 w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(118,84,214,0.16),transparent)]" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: "radial-gradient(rgba(14,127,89,.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 50% 60% at 25% 45%, #000 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 25% 45%, #000 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pt-14 lg:py-20 grid grid-cols-1 xl:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: pitch and contact directory */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          className="xl:col-span-7 flex flex-col gap-5"
        >
          {/* Phones: header centred like the other sections; desktop stays left-aligned */}
          <div className="flex flex-col gap-5 max-sm:gap-4 max-sm:items-center max-sm:text-center">
            <Eyebrow icon="event_available">{t.eyebrow}</Eyebrow>
            <SplitHeading className="h2-xl font-extrabold text-navy" parts={[t.h[0], { t: t.h[1], c: "text-green-ink" }]} breaks={[0]} />

            <p className="text-base sm:text-lg text-slate leading-relaxed max-w-[42rem] max-sm:[text-wrap:pretty]">{t.p}</p>
            <p className="text-base text-slate leading-relaxed max-w-[42rem] max-sm:[text-wrap:pretty]">{t.p2}</p>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Rail className="sm:contents" label={t.eyebrow}>
            {OFFICES.map((o) => (
              <div key={o.k} className={`group flex items-start gap-4 rounded-2xl bg-white border border-line p-4 hover:border-green/40 hover:shadow-[0_18px_40px_-28px_rgba(14,127,89,.5)] transition ${o.k === "india" ? "sm:col-span-2" : ""}`}>
                <span className="relative w-11 h-11 shrink-0 rounded-xl bg-green-tint text-green-ink flex items-center justify-center group-hover:bg-green group-hover:text-white transition-colors">
                  <Icon name="location_on" className="text-xl" />
                  <span className="absolute -right-1.5 -bottom-1.5 rounded-md bg-navy text-white text-[9px] font-extrabold px-1 py-px">{o.flag}</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-green-ink">{t[o.k]}</span>
                  <address className="not-italic text-sm font-semibold text-navy leading-relaxed">
                    {o.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </span>
              </div>
            ))}
            </Rail>
            <a href="mailto:info@digimabble.com" className="group flex items-start gap-4 rounded-2xl bg-navy text-white p-4 hover:bg-[#0f3152] transition">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-green to-teal flex items-center justify-center">
                <Icon name="mail" className="text-xl" />
              </span>
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-green-glow">{t.emailLabel}</span>
                <span className="block text-sm font-semibold">info@digimabble.com</span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-2xl bg-white border border-line p-4">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-green-tint text-green-ink flex items-center justify-center">
                <Icon name="call" className="text-xl" />
              </span>
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-[.14em] text-green-ink">{t.callLabel}</span>
                {PHONES.map(([c, label, tel]) => (
                  <a key={tel} href={`tel:${tel}`} className="flex items-baseline gap-2 text-sm font-semibold text-navy tabular-nums hover:text-green-ink">
                    {/* fixed-width country code, so both numbers start at the same place */}
                    <span className="w-5 shrink-0 text-slate text-xs font-bold">{c}</span>
                    {label}
                  </a>
                ))}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: contact form */}
        <motion.form
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
          className="xl:col-span-5 relative rounded-[2rem] bg-white border border-line p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-[0_40px_90px_-40px_rgba(11,37,64,.4)]"
        >
          <span aria-hidden="true" className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-green via-teal to-purple" />
          <h3 className="sm:col-span-2 text-2xl font-extrabold text-navy flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-green-tint text-green-ink flex items-center justify-center"><Icon name="forum" className="text-xl" /></span>
            {t.formTitle}
          </h3>
          <div className="sm:col-span-2 flex flex-col gap-1.5"><Label htmlFor="contact-name">{t.cName}</Label><input {...field("name")} maxLength={120} autoComplete="name" required /></div>
          <div className="sm:col-span-2 flex flex-col gap-1.5"><Label htmlFor="contact-email">{t.cEmail}</Label><input {...field("email")} maxLength={254} type="email" autoComplete="email" required /></div>
            <div className="flex flex-col gap-1.5"><Label htmlFor="contact-phone">{t.cPhone}</Label><input {...field("phone")} maxLength={40} type="tel" autoComplete="tel" /></div>
            <div className="flex flex-col gap-1.5"><Label htmlFor="contact-org">{t.cOrg}</Label><input {...field("org")} maxLength={160} autoComplete="organization" /></div>
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <Label htmlFor="contact-message">{t.cHelp}</Label>
            <textarea {...field("message")} rows={4} maxLength={2000} placeholder={t.cHelpPh} required />
          </div>
          <FormFooter t={t} kind="contact" status={status} err={err} submit={t.cSubmit} />
        </motion.form>
      </div>
    </section>
  );
}
