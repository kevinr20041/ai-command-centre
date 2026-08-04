import type { LucideIcon } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

interface StatTileProps {
  label: string;
  value: number;
  icon: LucideIcon;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  accent?: string;
}

export default function StatTile({ label, value, icon: Icon, decimals, prefix, suffix, accent = "var(--color-accent-cyan)" }: StatTileProps) {
  return (
    <GlassCard className="flex items-center gap-4 p-5">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
        style={{ backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`, borderColor: `color-mix(in srgb, ${accent} 30%, transparent)` }}
      >
        <Icon className="h-5 w-5" style={{ color: accent }} />
      </div>
      <div>
        <p className="font-mono-tabular text-2xl font-semibold text-[var(--color-text-primary)]">
          <AnimatedNumber value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
      </div>
    </GlassCard>
  );
}
