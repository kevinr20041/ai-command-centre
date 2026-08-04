import { Field, TextArea } from "@/components/forms/NewAgentWizard/Field";
import type { WizardData } from "@/components/forms/NewAgentWizard/types";

interface StepIntelligenceProps {
  data: WizardData;
  onChange: (patch: Partial<WizardData>) => void;
}

export default function StepIntelligence({ data, onChange }: StepIntelligenceProps) {
  return (
    <div className="space-y-5">
      <Field label="Instructions">
        <TextArea
          value={data.instructions}
          onChange={(e) => onChange({ instructions: e.target.value })}
          placeholder="How should this agent behave? Any checkpoints it must stop at?"
        />
      </Field>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Goals" hint="one per line">
          <TextArea value={data.goals} onChange={(e) => onChange({ goals: e.target.value })} />
        </Field>
        <Field label="Rules" hint="one per line">
          <TextArea value={data.rules} onChange={(e) => onChange({ rules: e.target.value })} />
        </Field>
        <Field label="Limitations" hint="one per line">
          <TextArea value={data.limitations} onChange={(e) => onChange({ limitations: e.target.value })} />
        </Field>
        <Field label="Knowledge base" hint="one per line">
          <TextArea value={data.knowledgeBase} onChange={(e) => onChange({ knowledgeBase: e.target.value })} />
        </Field>
      </div>
    </div>
  );
}
