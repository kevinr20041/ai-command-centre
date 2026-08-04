import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import type { Agent } from "@/lib/types";

export default function IdentitySection({ agent }: { agent: Agent }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Mission</p>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">{agent.identity.mission}</p>
      </GlassCard>
      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Personality</p>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">{agent.identity.personality}</p>
      </GlassCard>
      <GlassCard className="p-5 lg:col-span-2">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Description</p>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">{agent.description}</p>
      </GlassCard>
      <GlassCard className="p-5 lg:col-span-2">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Skills</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {agent.identity.skills.length === 0 && <p className="text-sm text-[var(--color-text-dim)]">No skills configured yet.</p>}
          {agent.identity.skills.map((skill) => (
            <Badge key={skill} tone="violet">
              {skill}
            </Badge>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
