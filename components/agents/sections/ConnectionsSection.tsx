import { Plug, Link2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import type { AgentConnection } from "@/lib/types";

const STATUS_TONE: Record<AgentConnection["status"], "mint" | "amber" | "red"> = {
  connected: "mint",
  disconnected: "amber",
  error: "red",
};

const KIND_LABEL: Record<AgentConnection["kind"], string> = {
  api: "API",
  webhook: "Webhook",
  tool: "Tool",
  platform: "Platform",
};

export default function ConnectionsSection({ connections }: { connections: AgentConnection[] }) {
  if (connections.length === 0) {
    return (
      <GlassCard className="flex flex-col items-center gap-2 p-10 text-center">
        <Plug className="h-6 w-6 text-[var(--color-text-dim)]" />
        <p className="text-sm text-[var(--color-text-muted)]">No APIs, tools or platforms connected to this agent yet.</p>
      </GlassCard>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {connections.map((c) => (
        <GlassCard key={c.id} className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-glass-border)] bg-white/[0.03]">
              <Link2 className="h-4 w-4 text-[var(--color-text-secondary)]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">{c.name}</p>
              <p className="text-xs text-[var(--color-text-dim)]">{KIND_LABEL[c.kind]}</p>
            </div>
          </div>
          <Badge tone={STATUS_TONE[c.status]}>{c.status}</Badge>
        </GlassCard>
      ))}
    </div>
  );
}
