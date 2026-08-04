import { Field, TextInput, TextArea } from "@/components/forms/NewAgentWizard/Field";
import AgentIcon from "@/components/ui/AgentIcon";
import { AGENT_TYPE_CATALOGUE } from "@/lib/agent-types";
import { cn } from "@/lib/utils";
import type { WizardData } from "@/components/forms/NewAgentWizard/types";

interface StepBasicsProps {
  data: WizardData;
  onChange: (patch: Partial<WizardData>) => void;
}

export default function StepBasics({ data, onChange }: StepBasicsProps) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-xs font-medium text-[var(--color-text-secondary)]">Agent type</span>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {AGENT_TYPE_CATALOGUE.map((t) => {
            const active = data.type === t.type;
            return (
              <button
                key={t.type}
                type="button"
                onClick={() => onChange({ type: t.type })}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-center transition-colors cursor-pointer",
                  active
                    ? "border-[var(--color-accent-cyan)]/50 bg-[var(--color-accent-cyan)]/10"
                    : "border-[var(--color-glass-border)] bg-white/[0.02] hover:bg-white/[0.04]",
                )}
              >
                <AgentIcon icon={t.icon} className={cn("h-5 w-5", active ? "text-[var(--color-accent-cyan)]" : "text-[var(--color-text-muted)]")} />
                <span className="text-[11px] leading-tight text-[var(--color-text-secondary)]">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Field label="Agent name">
        <TextInput
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g. Research Agent"
        />
      </Field>

      <Field label="Purpose" hint="one sentence — shows on the dashboard card">
        <TextInput
          value={data.purpose}
          onChange={(e) => onChange({ purpose: e.target.value })}
          placeholder="e.g. Scans markets and forums for emerging opportunities"
        />
      </Field>

      <Field label="Description">
        <TextArea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="What does this agent actually do, day to day?"
        />
      </Field>
    </div>
  );
}
