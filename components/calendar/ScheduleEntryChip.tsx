import Link from "next/link";
import AgentIcon from "@/components/ui/AgentIcon";
import type { Agent, ScheduleEntry } from "@/lib/types";

const AGENT_ACCENTS = [
  "var(--color-accent-cyan)",
  "var(--color-accent-violet)",
  "var(--color-accent-mint)",
  "var(--color-accent-amber)",
  "var(--color-accent-crimson)",
  "var(--color-accent-blue)",
];

export function agentAccent(agentId: string, agents: Agent[]): string {
  const idx = agents.findIndex((a) => a.id === agentId);
  return AGENT_ACCENTS[idx % AGENT_ACCENTS.length] ?? AGENT_ACCENTS[0];
}

export default function ScheduleEntryChip({ entry, agent, accent }: { entry: ScheduleEntry; agent: Agent | undefined; accent: string }) {
  const time = new Date(entry.startsAt).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit" });

  return (
    <Link
      href={agent ? `/agents/${agent.id}` : "#"}
      className="block rounded-lg border px-2.5 py-2 text-xs transition-colors hover:bg-white/[0.04]"
      style={{ borderColor: `color-mix(in srgb, ${accent} 30%, transparent)`, backgroundColor: `color-mix(in srgb, ${accent} 8%, transparent)` }}
    >
      <div className="flex items-center gap-1.5">
        <AgentIcon icon={agent?.icon} className="h-3 w-3 shrink-0" style={{ color: accent }} />
        <span className="font-mono-tabular text-[10px] text-[var(--color-text-dim)]">{time}</span>
      </div>
      <p className="mt-0.5 line-clamp-2 text-[var(--color-text-secondary)]">{entry.title}</p>
      {agent && <p className="text-[10px] text-[var(--color-text-dim)]">{agent.name}</p>}
    </Link>
  );
}
