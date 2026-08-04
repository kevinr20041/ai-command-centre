import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { getAgentTypeDef } from "@/lib/agent-types";
import { linesToArray, type WizardData } from "@/components/forms/NewAgentWizard/types";

export default function StepReview({ data }: { data: WizardData }) {
  const typeDef = getAgentTypeDef(data.type);

  return (
    <div className="space-y-4">
      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Type</p>
        <p className="mt-1 text-sm text-[var(--color-text-primary)]">{typeDef.label}</p>
      </GlassCard>
      <GlassCard className="p-5">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">{data.name || "Untitled agent"}</p>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{data.purpose || "No purpose set."}</p>
      </GlassCard>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <GlassCard className="p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Skills</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {linesToArray(data.skills).map((s) => (
              <Badge key={s} tone="violet">
                {s}
              </Badge>
            ))}
            {linesToArray(data.skills).length === 0 && <p className="text-sm text-[var(--color-text-dim)]">None set.</p>}
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Goals</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {linesToArray(data.goals).map((s) => (
              <Badge key={s} tone="mint">
                {s}
              </Badge>
            ))}
            {linesToArray(data.goals).length === 0 && <p className="text-sm text-[var(--color-text-dim)]">None set.</p>}
          </div>
        </GlassCard>
      </div>
      <p className="text-xs text-[var(--color-text-dim)]">
        This agent starts idle with no connections. You can wire it up (APIs, webhooks, tools) and add tasks from its profile page after creation.
      </p>
    </div>
  );
}
