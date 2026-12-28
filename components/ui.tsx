import type { ReactNode } from "react";

export const CARD =
  "tilt hover-ring ring-grad rounded-3xl bg-white border border-line p-5 sm:p-6 grid grid-cols-[auto_1fr] sm:flex sm:flex-col gap-x-4 gap-y-1 sm:gap-3";

export function Icon({ name, className = "", fill = false }: { name: string; className?: string; fill?: boolean }) {
  return (
    <span className={`ms ${fill ? "ms-fill" : ""} ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}

export function Eyebrow({ icon, children, dark = false, className = "" }: { icon: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span className={`eyebrow ${dark ? "eb-dark" : "eb-green"} ${className}`}>
      <span className="ic ms" aria-hidden="true">{icon}</span>
      {children}
    </span>
  );
}

export function Illustrative({ text, className = "px-6 pb-4" }: { text: string; className?: string }) {
  return (
    <p className={`${className} text-xs text-slate flex items-center gap-1`}>
      <Icon name="info" className="text-sm" />
      {text}
    </p>
  );
}

export function WindowBar({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-2 px-5 py-3 border-b border-line text-xs font-semibold text-slate">
      <span className="w-2.5 h-2.5 rounded-full bg-line" />
      <span className="w-2.5 h-2.5 rounded-full bg-line" />
      <span className="w-2.5 h-2.5 rounded-full bg-line" />
      <span className="ml-2 leading-snug sm:truncate">{title}</span>
      {right}
    </div>
  );
}

/** GreenLane mark: a "G" ring with a medical cross and circuit traces. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      {/* G ring, open at the upper right, with the inner bar */}
      <path d="M39.6 13.5A19 19 0 1 0 43 24H30" stroke="currentColor" strokeWidth="5.2" strokeLinecap="round" />
      {/* cross */}
      <path d="M21.5 13.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z" fill="currentColor" />
      {/* circuit traces */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M15.5 18.5h-5" />
        <path d="M15.5 22h-7" />
        <path d="M15.5 25.5h-5" />
      </g>
      <g fill="currentColor">
        <circle cx="9.6" cy="18.5" r="1.6" />
        <circle cx="7.6" cy="22" r="1.6" />
        <circle cx="9.6" cy="25.5" r="1.6" />
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none text-green ${className}`}>
      <LogoMark className="w-9 h-9 sm:w-10 sm:h-10" />
      <span className="mt-0.5 text-[17px] sm:text-lg font-medium tracking-tight">GreenLane</span>
    </span>
  );
}
