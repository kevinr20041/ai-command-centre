import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { formatRelativeTime } from "@/lib/utils";
import type { Agent, MemoryEntry } from "@/lib/types";

function ListCard({ title, items, tone }: { title: string; items: string[]; tone: "cyan" | "amber" | "red" | "mint" }) {
  return (
    <GlassCard className="p-5">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">{title}</p>
      {items.length === 0 ? (
        <p className="mt-1.5 text-sm text-[var(--color-text-dim)]">None configured.</p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: `var(--color-accent-${tone})` }} />
              {item}
            </li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}

const MEMORY_TONE: Record<MemoryEntry["category"], "cyan" | "violet" | "mint" | "amber" | "red" | "neutral"> = {
  decision: "cyan",
  strategy_success: "mint",
  strategy_failure: "red",
  preference: "violet",
  goal: "amber",
  fact: "neutral",
};

const MEMORY_LABEL: Record<MemoryEntry["category"], string> = {
  decision: "Decision",
  strategy_success: "Worked",
  strategy_failure: "Didn't work",
  preference: "Preference",
  goal: "Goal",
  fact: "Fact",
};

export default function IntelligenceSection({ agent, memory }: { agent: Agent; memory: MemoryEntry[] }) {
  return (
    <div className="space-y-4">
      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Instructions</p>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">{agent.intelligence.instructions}</p>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ListCard title="Goals" items={agent.intelligence.goals} tone="mint" />
        <ListCard title="Rules" items={agent.intelligence.rules} tone="cyan" />
        <ListCard title="Limitations" items={agent.intelligence.limitations} tone="red" />
        <ListCard title="Knowledge base" items={agent.intelligence.knowledgeBase} tone="amber" />
      </div>

      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Memory</p>
        {memory.length === 0 ? (
          <p className="mt-1.5 text-sm text-[var(--color-text-dim)]">This agent hasn&apos;t recorded anything to memory yet.</p>
        ) : (
          <ul className="mt-2.5 space-y-2.5">
            {memory
              .slice()
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .map((m) => (
                <li key={m.id} className="flex items-start gap-3 rounded-xl border border-[var(--color-glass-border)] bg-white/[0.02] px-3.5 py-2.5">
                  <Badge tone={MEMORY_TONE[m.category]} className="mt-0.5 shrink-0">
                    {MEMORY_LABEL[m.category]}
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-[var(--color-text-secondary)]">{m.content}</p>
                    <p className="mt-0.5 text-[10px] text-[var(--color-text-dim)]">{formatRelativeTime(m.createdAt)}</p>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
