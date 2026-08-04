import PageShell from "@/components/layout/PageShell";
import GlassCard from "@/components/ui/GlassCard";
import WeekGrid from "@/components/calendar/WeekGrid";
import { agentAccent } from "@/components/calendar/ScheduleEntryChip";
import AgentIcon from "@/components/ui/AgentIcon";
import { repository } from "@/lib/data";

// Schedule data is mutable at runtime — never prerender this page statically.
export const dynamic = "force-dynamic";

const DAY_LABELS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + diff);
  return d;
}

// Local-time date key (not UTC) — grouping by calendar day must follow the
// viewer's local day boundary, not get shifted by toISOString()'s UTC conversion.
function localDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default async function CalendarPage() {
  const [agents, schedule] = await Promise.all([repository.listAgents(), repository.listSchedule()]);

  const weekStart = startOfWeek(new Date());
  const todayKey = localDateKey(new Date());
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + i);
    const dateIso = localDateKey(date);
    const isToday = dateIso === todayKey;

    const entries = schedule
      .filter((s) => localDateKey(new Date(s.startsAt)) === dateIso)
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

    return {
      dateIso,
      label: DAY_LABELS[i],
      dayNumber: date.getDate(),
      isToday,
      entries,
    };
  });

  return (
    <PageShell>
      {agents.length > 0 && (
        <GlassCard className="mb-4 flex flex-wrap items-center gap-4 p-3.5">
          <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Agents</span>
          {agents.map((agent) => {
            const accent = agentAccent(agent.id, agents);
            return (
              <span key={agent.id} className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                <AgentIcon icon={agent.icon} className="h-3.5 w-3.5" style={{ color: accent }} />
                {agent.name}
              </span>
            );
          })}
        </GlassCard>
      )}
      <WeekGrid days={days} agents={agents} />
    </PageShell>
  );
}
