import { Bot } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import AgentCard from "@/components/agents/AgentCard";
import GlassCard from "@/components/ui/GlassCard";
import { repository } from "@/lib/data";

// Agent list is mutable at runtime (created via the UI) — never prerender this page statically.
export const dynamic = "force-dynamic";

export default async function AgentsPage() {
  const agents = await repository.listAgents();

  if (agents.length === 0) {
    return (
      <PageShell>
        <GlassCard className="flex flex-col items-center gap-2 p-12 text-center">
          <Bot className="h-8 w-8 text-[var(--color-text-dim)]" />
          <p className="text-sm text-[var(--color-text-muted)]">No agents deployed yet — bring your first one online.</p>
        </GlassCard>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </PageShell>
  );
}
