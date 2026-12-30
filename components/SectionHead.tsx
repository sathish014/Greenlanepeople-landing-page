import type { ComponentProps, ReactNode } from "react";
import { Eyebrow, Icon } from "./ui";
import { Reveal, SplitHeading } from "./motion";

type Parts = ComponentProps<typeof SplitHeading>["parts"];

const PATH = "M44 150 C 90 162, 132 122, 168 70";

/* Decorative art for the empty space either side of a centered section header (xl screens):
   a floating icon tile pair, a dotted field, a soft glow and a dashed connector with a travelling pulse
   that leads toward the heading. Icons only, so nothing here needs translating. */
function SideArt({ icons, dark }: { icons: [string, string, string, string]; dark: boolean }) {
  const big = dark
    ? "bg-white/10 border-white/15 text-green-glow"
    : "bg-white border-line text-green-ink";
  const small = dark
    ? "bg-white/[.06] border-white/10 text-teal"
    : "bg-mint border-line text-purple";
  const line = dark ? "rgba(127,224,188,.38)" : "rgba(14,127,89,.3)";

  return (
    <div aria-hidden="true" className="hidden xl:block pointer-events-none">
      {[0, 1].map((side) => {
        const left = side === 0;
        const [a, b] = left ? icons.slice(0, 2) : icons.slice(2);
        return (
          <div key={side} className={`absolute top-0 ${left ? "left-0 2xl:-left-28" : "right-0 2xl:-right-28"} w-[170px] h-[200px]`}>
            <div
              className="absolute -inset-6 rounded-full"
              style={{
                background: left
                  ? "radial-gradient(closest-side, rgba(22,163,106,.16), transparent)"
                  : "radial-gradient(closest-side, rgba(118,84,214,.14), transparent)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(${dark ? "rgba(255,255,255,.22)" : "rgba(14,127,89,.22)"} 1.2px, transparent 1.2px)`,
                backgroundSize: "16px 16px",
                maskImage: "radial-gradient(closest-side, #000, transparent)",
                WebkitMaskImage: "radial-gradient(closest-side, #000, transparent)",
              }}
            />
            <svg
              className="absolute inset-0 w-full h-full overflow-visible"
              viewBox="0 0 170 200"
              fill="none"
              style={left ? undefined : { transform: "scaleX(-1)" }}
            >
              <path d={PATH} stroke={line} strokeWidth="1.5" strokeDasharray="4 6" strokeLinecap="round" />
              <circle cx="168" cy="70" r="3.5" fill={dark ? "#7FE0BC" : "#16A36A"} />
              <circle r="3" fill="#20B7B0">
                <animateMotion dur="3.2s" repeatCount="indefinite" path={PATH} />
              </circle>
            </svg>
            <span
              className={`float-a absolute ${left ? "left-4 rotate-[-8deg]" : "right-4 rotate-[8deg]"} top-16 w-16 h-16 rounded-2xl border flex items-center justify-center shadow-[0_18px_40px_-18px_rgba(11,37,64,.4)] ${big}`}
            >
              <Icon name={a} className="text-[30px]" />
            </span>
            <span
              className={`float-c absolute ${left ? "left-[6.5rem] rotate-[6deg]" : "right-[6.5rem] rotate-[-6deg]"} top-1 w-11 h-11 rounded-xl border flex items-center justify-center shadow-[0_12px_28px_-14px_rgba(11,37,64,.35)] ${small}`}
            >
              <Icon name={b} className="text-[20px]" />
            </span>
            <span
              className={`absolute ${left ? "left-2" : "right-2"} bottom-1 w-12 h-12 rounded-full border-2 border-dashed ${dark ? "border-white/15" : "border-green/25"}`}
            />
          </div>
        );
      })}
    </div>
  );
}

/* Centered section header: eyebrow, two-line heading (second line in the accent colour), then the intro. */
export default function SectionHead({
  eyebrow,
  icon,
  h,
  p,
  art,
  dark = false,
  className = "",
}: {
  eyebrow: ReactNode;
  icon: string;
  h: Parts;
  p?: ReactNode;
  art?: [string, string, string, string];
  dark?: boolean;
  className?: string;
}) {
  return (
    <header className={`relative flex flex-col items-center text-center gap-4 lg:gap-5 mb-10 lg:mb-12 ${className}`}>
      {art && <SideArt icons={art} dark={dark} />}
      <div className="relative w-full flex flex-col items-center gap-3 max-w-[56rem] 2xl:max-w-[68rem]">
        <Reveal as="span"><Eyebrow dark={dark} icon={icon}>{eyebrow}</Eyebrow></Reveal>
        <SplitHeading
          className={`h2-xl font-extrabold ${dark ? "" : "text-navy"}`}
          parts={h}
          breaks={h.length > 1 ? [0] : []}
        />
      </div>
      {p && (
        <Reveal
          as="p"
          className={`relative mx-auto w-full text-base sm:text-lg leading-relaxed max-w-[60rem] sm:[text-wrap:balance] max-sm:[text-wrap:pretty] ${dark ? "text-white/70" : "text-slate"}`}
        >
          {p}
        </Reveal>
      )}
    </header>
  );
}
