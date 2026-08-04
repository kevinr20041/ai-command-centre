import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import GlassCard from "@/components/ui/GlassCard";
import StatusDot from "@/components/ui/StatusDot";
import Badge from "@/components/ui/Badge";
import AgentIcon from "@/components/ui/AgentIcon";
import AgentProfileTabs from "@/components/agents/AgentProfileTabs";
import AgentActions from "@/components/agents/AgentActions";
import { getAgentTypeDef } from "@/lib/agent-types";
import { STATUS_LABEL } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/utils";
import { repository } from "@/lib/data";

export default async function AgentProfilePage({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  const agent = await repository.getAgent(agentId);
  if (!agent) notFound();

  const [tasks, schedule, memory, metrics] = await Promise.all([
    repository.listTasks({ agentId }),
    repository.listSchedule(),
    repository.listMemory(agentId),
    repository.listMetrics(agentId),
  ]);

  const agentSchedule = schedule.filter((s) => s.agentId === agentId);
  const typeDef = getAgentTypeDef(agent.type);

  return (
    <PageShell>
      <GlassCard glow className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-glass-border)] bg-white/[0.04]">
              <AgentIcon icon={agent.icon} className="h-7 w-7 text-[var(--color-accent-cyan)]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-xl font-semibold text-[var(--color-text-primary)]">{agent.name}</h2>
                <Badge tone="neutral">{typeDef.label}</Badge>
              </div>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-text-muted)]">{agent.purpose}</p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)]">
              <StatusDot status={agent.status} />
              {STATUS_LABEL[agent.status]}
            </span>
            <span className="text-xs text-[var(--color-text-dim)]">Active {formatRelativeTime(agent.lastActiveAt)}</span>
            {agent.nextScheduledAt && (
              <span className="text-xs text-[var(--color-text-dim)]">Next scheduled {formatRelativeTime(agent.nextScheduledAt)}</span>
            )}
            <div className="mt-1">
              <AgentActions agent={agent} />
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="mt-6">
        <AgentProfileTabs agent={agent} tasks={tasks} schedule={agentSchedule} memory={memory} metrics={metrics} />
      </div>
    </PageShell>
  );
}
