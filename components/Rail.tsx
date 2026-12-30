import type { ReactNode } from "react";

/**
 * Card group wrapper. On phones the cards stack one below another (no swipe carousel).
 * From `sm` up, `className` lays the cards out as a grid/row as before.
 */
export function Rail({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  label?: string;
}) {
  return (
    <div
      role={label ? "region" : undefined}
      aria-label={label}
      className={`${className} max-sm:flex max-sm:flex-col max-sm:gap-4`}
    >
      {children}
    </div>
  );
}
