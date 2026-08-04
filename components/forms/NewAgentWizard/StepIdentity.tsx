import { Field, TextInput, TextArea } from "@/components/forms/NewAgentWizard/Field";
import type { WizardData } from "@/components/forms/NewAgentWizard/types";

interface StepIdentityProps {
  data: WizardData;
  onChange: (patch: Partial<WizardData>) => void;
}

export default function StepIdentity({ data, onChange }: StepIdentityProps) {
  return (
    <div className="space-y-5">
      <Field label="Mission">
        <TextArea
          value={data.mission}
          onChange={(e) => onChange({ mission: e.target.value })}
          placeholder="What is this agent ultimately trying to achieve?"
        />
      </Field>
      <Field label="Personality">
        <TextInput
          value={data.personality}
          onChange={(e) => onChange({ personality: e.target.value })}
          placeholder="e.g. Methodical, cites sources, no fluff"
        />
      </Field>
      <Field label="Skills" hint="one per line">
        <TextArea
          value={data.skills}
          onChange={(e) => onChange({ skills: e.target.value })}
          placeholder={"Competitor research\nScriptwriting\nSEO metadata"}
        />
      </Field>
    </div>
  );
}
