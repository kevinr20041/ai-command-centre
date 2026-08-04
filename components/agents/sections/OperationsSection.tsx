import type { ComponentType } from "react";
import { Check, ArrowRight, TriangleAlert, CalendarClock, Loader } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { formatDateTime, formatRelativeTime } from "@/lib/utils";
import type { Agent, ScheduleEntry, Task } from "@/lib/types";

function TaskRow({ task }: { task: Task }) {
  const icon = {
    completed: <Check className="h-3.5 w-3.5 text-[var(--color-accent-mint)]" />,
    in_progress: <Loader className="h-3.5 w-3.5 animate-spin text-[var(--color-accent-cyan)]" />,
    upcoming: <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent-violet)]" />,
    blocked: <TriangleAlert className="h-3.5 w-3.5 text-[var(--color-accent-amber)]" />,
    failed: <TriangleAlert className="h-3.5 w-3.5 text-[var(--color-accent-red)]" />,
  }[task.status];

  return (
    <li className="flex items-start justify-between gap-3 border-b border-[var(--color-glass-border)] py-2.5 last:border-none">
      <div className="flex items-start gap-2.5">
        {icon}
        <div>
          <p className="text-sm text-[var(--color-text-secondary)]">{task.title}</p>
          {task.description && <p className="text-xs text-[var(--color-text-dim)]">{task.description}</p>}
        </div>
      </div>
      <span className="shrink-0 text-[10px] text-[var(--color-text-dim)]">
        {task.completedAt ? formatRelativeTime(task.completedAt) : task.dueAt ? `Due ${formatDateTime(task.dueAt)}` : "—"}
      </span>
    </li>
  );
}

interface OperationsSectionProps {
  agent: Agent;
  tasks: Task[];
  schedule: ScheduleEntry[];
  ExtensionComponent?: ComponentType<{ agent: Agent; tasks: Task[] }>;
}

export default function OperationsSection({ agent, tasks, schedule, ExtensionComponent }: OperationsSectionProps) {
  const inProgress = tasks.filter((t) => t.status === "in_progress");
  const completed = tasks.filter((t) => t.status === "completed").sort((a, b) => (b.completedAt ?? "").localeCompare(a.completedAt ?? ""));
  const upcoming = tasks.filter((t) => t.status === "upcoming");
  const blockedOrFailed = tasks.filter((t) => t.status === "blocked" || t.status === "failed");

  return (
    <div className="space-y-4">
      {ExtensionComponent && <ExtensionComponent agent={agent} tasks={tasks} />}

      {blockedOrFailed.length > 0 && (
        <GlassCard className="border-[var(--color-accent-red)]/30 p-5">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[var(--color-accent-red)]">
            <TriangleAlert className="h-3.5 w-3.5" /> Problems detected
          </p>
          <ul className="mt-2">
            {blockedOrFailed.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">In progress</p>
          {inProgress.length === 0 ? (
            <p className="mt-2 text-sm text-[var(--color-text-dim)]">Nothing in progress right now.</p>
          ) : (
            <ul className="mt-1">
              {inProgress.map((task) => (
                <TaskRow key={task.id} task={task} />
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Upcoming</p>
          {upcoming.length === 0 ? (
            <p className="mt-2 text-sm text-[var(--color-text-dim)]">Nothing queued.</p>
          ) : (
            <ul className="mt-1">
              {upcoming.map((task) => (
                <TaskRow key={task.id} task={task} />
              ))}
            </ul>
          )}
        </GlassCard>

        <GlassCard className="p-5">
          <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">
            <CalendarClock className="h-3.5 w-3.5" /> Schedule
          </p>
          {schedule.length === 0 ? (
            <p className="mt-2 text-sm text-[var(--color-text-dim)]">No recurring schedule set.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {schedule
                .slice()
                .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
                .map((s) => (
                  <li key={s.id} className="text-sm text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-text-primary)]">{formatDateTime(s.startsAt)}</span> — {s.title}
                    <Badge tone="neutral" className="ml-2">
                      {s.recurrence}
                    </Badge>
                  </li>
                ))}
            </ul>
          )}
        </GlassCard>
      </div>

      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Work history ({completed.length} completed)</p>
        {completed.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--color-text-dim)]">No completed tasks yet.</p>
        ) : (
          <ul className="mt-1">
            {completed.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
