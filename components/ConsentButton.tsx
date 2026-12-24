"use client";

export const openConsent = () => window.dispatchEvent(new Event("gl:open-consent"));

export default function ConsentButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={openConsent} className="py-2 sm:py-0 hover:text-white underline-offset-2 hover:underline">
      {label}
    </button>
  );
}
