"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./ui";
import { FormFooter, Label, useLeadForm } from "./LeadForm";
import type { Dict } from "@/lib/i18n";

/**
 * "Book a demo" dialog. Any link to #book-demo opens it; without JavaScript those links
 * fall back to the contact section. Native <dialog> gives focus trapping and Esc to close.
 */
export default function DemoModal({ t }: { t: Dict["demo"] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { status, err, submit, field } = useLeadForm("demo", ["name", "org"], t);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#book-demo"]');
      if (!a) return;
      e.preventDefault();
      open();
    };
    document.addEventListener("click", onClick);
    if (location.hash === "#book-demo") open();
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="demo-modal-title"
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto w-[calc(100%-1.5rem)] max-w-[44rem] max-h-[calc(100dvh-1.5rem)] rounded-[2rem] bg-white p-0 text-navy shadow-[0_40px_120px_-30px_rgba(11,37,64,.6)] backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={submit} noValidate className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 p-6 sm:p-10">
        <span aria-hidden="true" className="absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r from-green via-teal to-purple" />
        <button
          type="button"
          onClick={close}
          aria-label={t.close}
          className="absolute right-4 top-4 sm:right-5 sm:top-5 w-10 h-10 rounded-full bg-mint text-navy flex items-center justify-center hover:bg-green-tint transition"
        >
          <Icon name="close" className="text-xl" />
        </button>
        <div className="sm:col-span-2 pr-12">
          <h2 id="demo-modal-title" className="text-2xl sm:text-[2rem] font-extrabold leading-tight">{t.mTitle}</h2>
          <p className="mt-2 text-base text-slate leading-relaxed">{t.mP}</p>
        </div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="demo-name">{t.mName}</Label><input {...field("name")} maxLength={120} autoComplete="name" placeholder="John Doe" required /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="demo-email">{t.mEmail}</Label><input {...field("email")} maxLength={254} type="email" autoComplete="email" placeholder="john@clinic.com" required /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="demo-org">{t.mOrg}</Label><input {...field("org")} maxLength={160} autoComplete="organization" required /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="demo-role">{t.mRole}</Label><input {...field("role")} maxLength={120} autoComplete="organization-title" /></div>
        <div className="sm:col-span-2 flex flex-col gap-1.5"><Label htmlFor="demo-size">{t.mSize}</Label><input {...field("size")} maxLength={80} placeholder={t.mSizePh} /></div>
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <Label htmlFor="demo-message">{t.mMsg}</Label>
          <textarea {...field("message")} rows={3} maxLength={2000} placeholder={t.mMsgPh} />
        </div>
        <FormFooter t={t} kind="demo" status={status} err={err} submit={t.mSubmit} yellow />
      </form>
    </dialog>
  );
}
