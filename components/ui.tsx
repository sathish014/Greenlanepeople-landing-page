import Image from "next/image";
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

/** GreenLane mark: the "G" ring with a medical cross and circuit traces (brand artwork). */
export function LogoMark({ className = "" }: { className?: string }) {
  return <Image src="/images/greenlane-mark.png" alt="" aria-hidden="true" width={364} height={363} sizes="48px" className={`object-contain ${className}`} />;
}

/** Full GreenLane logo: mark above the wordmark (brand artwork). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/greenlane-logo.png"
      alt="GreenLane"
      width={741}
      height={495}
      priority
      sizes="96px"
      className={`h-[50px] sm:h-[56px] w-auto ${className}`}
    />
  );
}
