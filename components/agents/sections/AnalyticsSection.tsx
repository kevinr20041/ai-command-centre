import GlassCard from "@/components/ui/GlassCard";
import PerformanceSparkline from "@/components/dashboard/PerformanceSparkline";
import { formatCurrency } from "@/lib/utils";
import type { MemoryEntry, PerformanceMetric } from "@/lib/types";

function MetricTile({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <GlassCard className="p-4">
      <p className="font-mono-tabular text-xl font-semibold" style={{ color: accent }}>
        {value}
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">{label}</p>
    </GlassCard>
  );
}

export default function AnalyticsSection({ metrics, memory }: { metrics: PerformanceMetric[]; memory: MemoryEntry[] }) {
  const sorted = [...metrics].sort((a, b) => a.date.localeCompare(b.date));
  const timeSavedMinutes = metrics.reduce((sum, m) => sum + m.timeSavedMinutes, 0);
  const valueGenerated = metrics.reduce((sum, m) => sum + m.valueGenerated, 0);
  const cost = metrics.reduce((sum, m) => sum + (m.costIncurred ?? 0), 0);
  const avgSuccessRate = metrics.length ? metrics.reduce((sum, m) => sum + m.successRate, 0) / metrics.length : 0;
  const improvements = memory.filter((m) => m.category === "strategy_success" || m.category === "strategy_failure").length;
  const latestScore = sorted.at(-1)?.performanceScore ?? 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricTile label="Time spent working" value={`${Math.round(timeSavedMinutes / 60)}h`} accent="var(--color-accent-cyan)" />
        <MetricTile label="Success rate" value={`${Math.round(avgSuccessRate * 100)}%`} accent="var(--color-accent-mint)" />
        <MetricTile label="Value generated" value={formatCurrency(valueGenerated)} accent="var(--color-accent-violet)" />
        <MetricTile label="Cost incurred" value={formatCurrency(cost)} accent="var(--color-accent-amber)" />
      </div>

      <GlassCard className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Performance score trend</p>
          <span className="font-mono-tabular text-sm font-semibold text-[var(--color-text-primary)]">{Math.round(latestScore)}</span>
        </div>
        <div className="mt-3">
          <PerformanceSparkline values={sorted.map((m) => m.performanceScore)} width={480} height={80} />
        </div>
      </GlassCard>

      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Improvements logged</p>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
          {improvements === 0
            ? "No strategy outcomes recorded yet."
            : `${improvements} strategy outcome${improvements > 1 ? "s" : ""} recorded in memory — see the Intelligence tab for details.`}
        </p>
      </GlassCard>
    </div>
  );
}
