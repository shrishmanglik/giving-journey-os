import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "good" | "risk" | "unknown";
  className?: string;
}) {
  const tones = {
    neutral: "border-[var(--line)] bg-white/60 text-[var(--muted)]",
    good: "border-emerald-700/20 bg-emerald-100 text-emerald-900",
    risk: "border-rose-700/20 bg-rose-100 text-rose-950",
    unknown: "border-amber-700/20 bg-amber-100 text-amber-950",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}
