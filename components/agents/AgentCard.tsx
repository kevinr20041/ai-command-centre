import Link from "next/link";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import StatusDot from "@/components/ui/StatusDot";
import AgentIcon from "@/components/ui/AgentIcon";
import { getAgentTypeDef } from "@/lib/agent-types";
import { STATUS_LABEL } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/utils";
import type { Agent } from "@/lib/types";

export default function AgentCard({ agent }: { agent: Agent }) {
  const typeDef = getAgentTypeDef(agent.type);

  return (
    <Link href={`/agents/${agent.id}`}>
      <GlassCard className="h-full p-5 transition-all hover:border-[var(--color-glass-border-strong)] hover:-translate-y-0.5">
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-glass-border)] bg-white/[0.04]">
            <AgentIcon icon={agent.icon} className="h-5 w-5 text-[var(--color-accent-cyan)]" />
          </div>
          <Badge tone="neutral">{typeDef.label}</Badge>
        </div>
        <h3 className="mt-3.5 font-display text-base font-semibold text-[var(--color-text-primary)]">{agent.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-[var(--color-text-muted)]">{agent.purpose}</p>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-glass-border)] pt-3.5">
          <span className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)]">
            <StatusDot status={agent.status} />
            {STATUS_LABEL[agent.status]}
          </span>
          <span className="text-[10px] text-[var(--color-text-dim)]">Active {formatRelativeTime(agent.lastActiveAt)}</span>
        </div>
      </GlassCard>
    </Link>
  );
}
