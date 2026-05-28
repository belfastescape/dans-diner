import { MiniDinerBadge } from "./MiniDinerBadge";

type Props = { size?: "sm" | "md" | "lg"; inverse?: boolean };

const SIZES = {
  sm: { main: "text-2xl", script: "text-xl" },
  md: { main: "text-3xl", script: "text-2xl" },
  lg: { main: "text-5xl md:text-6xl", script: "text-4xl md:text-5xl" },
} as const;

export function Logo({ size = "md", inverse = false }: Props) {
  const sizes = SIZES[size];
  return (
    <div className="inline-flex items-center gap-2" aria-label={SITE_LABEL}>
      <MiniDinerBadge size={size === "lg" ? 34 : 24} />
      <span className={`font-display ${sizes.main} leading-none ${inverse ? "text-cream" : "text-ink"}`}>
        DAN&apos;S
      </span>
      <span
        className={`font-script ${sizes.script} text-pop leading-none -ml-1`}
        style={{ transform: "rotate(-4deg) translateY(2px)", display: "inline-block" }}
      >
        Diner
      </span>
    </div>
  );
}

const SITE_LABEL = "Dan's Diner";
