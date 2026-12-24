import type { Locale } from "@/lib/i18n/locales";

const UK = () => (
  <>
    <clipPath id="fl-uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
    <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#fl-uk-t)" stroke="#C8102E" strokeWidth="4" />
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
  </>
);

const vertical = (a: string, b: string, c: string) => (
  <>
    <rect width="20" height="30" fill={a} />
    <rect x="20" width="20" height="30" fill={b} />
    <rect x="40" width="20" height="30" fill={c} />
  </>
);

const FLAGS: Record<Locale, () => React.ReactNode> = {
  en: UK,
  fr: () => vertical("#002654", "#fff", "#CE1126"),
  nl: () => (
    <>
      <rect width="60" height="10" fill="#AE1C28" />
      <rect y="10" width="60" height="10" fill="#fff" />
      <rect y="20" width="60" height="10" fill="#21468B" />
    </>
  ),
  pl: () => (
    <>
      <rect width="60" height="15" fill="#fff" />
      <rect y="15" width="60" height="15" fill="#DC143C" />
    </>
  ),
  es: () => (
    <>
      <rect width="60" height="30" fill="#AA151B" />
      <rect y="7.5" width="60" height="15" fill="#F1BF00" />
      <rect x="14" y="10.5" width="6" height="9" rx="1.2" fill="#AA151B" opacity=".85" />
    </>
  ),
};

export function Flag({ code, className = "" }: { code: Locale; className?: string }) {
  const F = FLAGS[code];
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none" className={`rounded-[4px] shadow-[0_0_0_1px_rgba(11,37,64,.1)] overflow-hidden ${className}`} aria-hidden="true">
      <F />
    </svg>
  );
}
