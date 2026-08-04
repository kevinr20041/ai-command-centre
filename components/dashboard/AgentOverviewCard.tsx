"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, TriangleAlert, Clock } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import StatusDot from "@/components/ui/StatusDot";
import ProgressRing from "@/components/ui/ProgressRing";
import AgentIcon from "@/components/ui/AgentIcon";
import { STATUS_LABEL } from "@/lib/constants";
import { formatRelativeTime, formatCurrency } from "@/lib/utils";
import type { Agent, Task } from "@/lib/types";

interface AgentOverviewCardProps {
  agent: Agent;
  currentTask: Task | null;
  completedToday: Task[];
  upcoming: Task[];
  problems: number;
  performanceScore: number;
  timeSavedMinutes: number;
  valueGenerated: number;
  index: number;
}

export default function AgentOverviewCard({
  agent,
  currentTask,
  completedToday,
  upcoming,
  problems,
  performanceScore,
  timeSavedMinutes,
  valueGenerated,
  index,
}: AgentOverviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/agents/${agent.id}`}>
        <GlassCard glow className="group h-full p-5 transition-all hover:border-[var(--color-glass-border-strong)] hover:-translate-y-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-glass-border)] bg-white/[0.04]">
                <AgentIcon icon={agent.icon} className="h-5 w-5 text-[var(--color-accent-cyan)]" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--color-text-primary)]">{agent.name}</h3>
                <p className="line-clamp-1 text-xs text-[var(--color-text-muted)]">{agent.purpose}</p>
              </div>
            </div>
            <ProgressRing value={performanceScore} size={44} strokeWidth={4} />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <StatusDot status={agent.status} />
            <span className="text-xs font-medium text-[var(--color-text-secondary)]">{STATUS_LABEL[agent.status]}</span>
            {problems > 0 && (
              <Badge tone="red" className="ml-auto">
                <TriangleAlert className="h-3 w-3" />
                {problems} problem{problems > 1 ? "s" : ""}
              </Badge>
            )}
          </div>

          {currentTask && (
            <div className="mt-4 rounded-xl border border-[var(--color-glass-border)] bg-white/[0.03] px-3.5 py-2.5">
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Current task</p>
              <p className="mt-0.5 text-sm text-[var(--color-text-primary)]">{currentTask.title}</p>
            </div>
          )}

          {completedToday.length > 0 && (
            <div className="mt-3.5">
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Completed today</p>
              <ul className="mt-1.5 space-y-1">
                {completedToday.slice(0, 3).map((task) => (
                  <li key={task.id} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--color-accent-mint)]" />
                    <span className="line-clamp-1">{task.title}</span>
                  </li>
                ))}
                {completedToday.length > 3 && (
                  <li className="text-xs text-[var(--color-text-dim)]">+{completedToday.length - 3} more</li>
                )}
              </ul>
            </div>
          )}

          {upcoming.length > 0 && (
            <div className="mt-3.5">
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Next</p>
              <ul className="mt-1.5 space-y-1">
                {upcoming.slice(0, 3).map((task) => (
                  <li key={task.id} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                    <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-[var(--color-accent-violet)]" />
                    <span className="line-clamp-1">{task.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--color-glass-border)] pt-3.5">
            <div>
              <p className="font-mono-tabular text-sm font-semibold text-[var(--color-text-primary)]">{Math.round(timeSavedMinutes / 60)}h</p>
              <p className="text-[10px] text-[var(--color-text-dim)]">Time saved</p>
            </div>
            <div>
              <p className="font-mono-tabular text-sm font-semibold text-[var(--color-text-primary)]">{formatCurrency(valueGenerated)}</p>
              <p className="text-[10px] text-[var(--color-text-dim)]">Value generated</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] text-[var(--color-text-dim)]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Active {formatRelativeTime(agent.lastActiveAt)}
            </span>
            {agent.nextScheduledAt && <span>Next: {formatRelativeTime(agent.nextScheduledAt)}</span>}
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}
