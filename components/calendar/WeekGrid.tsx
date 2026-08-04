"use client";

import GlassCard from "@/components/ui/GlassCard";
import ScheduleEntryChip, { agentAccent } from "@/components/calendar/ScheduleEntryChip";
import { cn } from "@/lib/utils";
import type { Agent, ScheduleEntry } from "@/lib/types";

interface DayColumn {
  dateIso: string;
  label: string;
  dayNumber: number;
  isToday: boolean;
  entries: ScheduleEntry[];
}

export default function WeekGrid({ days, agents }: { days: DayColumn[]; agents: Agent[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
      {days.map((day) => (
        <GlassCard
          key={day.dateIso}
          raised={day.isToday}
          className={cn("flex min-h-[220px] flex-col p-3.5", day.isToday && "border-[var(--color-accent-cyan)]/40")}
        >
          <div className="mb-2.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-[var(--color-text-secondary)]">{day.label}</p>
              <p className="font-mono-tabular text-lg font-semibold text-[var(--color-text-primary)]">{day.dayNumber}</p>
            </div>
            {day.isToday && (
              <span className="relative flex items-center gap-1.5 rounded-full border border-[var(--color-accent-cyan)]/40 bg-[var(--color-accent-cyan)]/10 px-2 py-1 text-[10px] font-medium text-[var(--color-accent-cyan)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-accent-cyan)] opacity-70" />
                  <span className="absolute inset-0 rounded-full bg-[var(--color-accent-cyan)]" />
                </span>
                Today
              </span>
            )}
          </div>

          <div className="flex-1 space-y-1.5">
            {day.entries.length === 0 ? (
              <p className="text-[11px] text-[var(--color-text-dim)]">Nothing scheduled.</p>
            ) : (
              day.entries.map((entry) => (
                <ScheduleEntryChip
                  key={entry.id}
                  entry={entry}
                  agent={agents.find((a) => a.id === entry.agentId)}
                  accent={agentAccent(entry.agentId, agents)}
                />
              ))
            )}
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
