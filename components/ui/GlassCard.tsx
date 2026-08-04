import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  raised?: boolean;
  glow?: boolean;
}

export default function GlassCard({ className, raised, glow, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border backdrop-blur-xl",
        raised
          ? "border-[var(--color-glass-border-strong)] bg-[var(--color-glass-surface-raised)]"
          : "border-[var(--color-glass-border)] bg-[var(--color-glass-surface)]",
        glow && "shadow-[0_0_40px_-12px_rgba(56,229,240,0.25)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
