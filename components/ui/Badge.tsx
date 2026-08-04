import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeTone = "cyan" | "violet" | "mint" | "amber" | "red" | "neutral";

const TONE_CLASSES: Record<BadgeTone, string> = {
  cyan: "bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)] border-[var(--color-accent-cyan)]/30",
  violet: "bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)] border-[var(--color-accent-violet)]/30",
  mint: "bg-[var(--color-accent-mint)]/10 text-[var(--color-accent-mint)] border-[var(--color-accent-mint)]/30",
  amber: "bg-[var(--color-accent-amber)]/10 text-[var(--color-accent-amber)] border-[var(--color-accent-amber)]/30",
  red: "bg-[var(--color-accent-red)]/10 text-[var(--color-accent-red)] border-[var(--color-accent-red)]/30",
  neutral: "bg-white/5 text-[var(--color-text-secondary)] border-[var(--color-glass-border)]",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export default function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export type { BadgeTone };
