"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import StepBasics from "@/components/forms/NewAgentWizard/StepBasics";
import StepIdentity from "@/components/forms/NewAgentWizard/StepIdentity";
import StepIntelligence from "@/components/forms/NewAgentWizard/StepIntelligence";
import StepReview from "@/components/forms/NewAgentWizard/StepReview";
import { EMPTY_WIZARD_DATA, linesToArray, type WizardData } from "@/components/forms/NewAgentWizard/types";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "basics", label: "Basics" },
  { key: "identity", label: "Identity" },
  { key: "intelligence", label: "Intelligence" },
  { key: "review", label: "Review" },
];

export default function NewAgentWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(EMPTY_WIZARD_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = (patch: Partial<WizardData>) => setData((prev) => ({ ...prev, ...patch }));

  const canProceed = step === 0 ? Boolean(data.type && data.name && data.purpose) : true;

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: data.type,
          name: data.name,
          purpose: data.purpose,
          description: data.description,
          identity: {
            mission: data.mission,
            personality: data.personality,
            skills: linesToArray(data.skills),
          },
          intelligence: {
            instructions: data.instructions,
            goals: linesToArray(data.goals),
            rules: linesToArray(data.rules),
            limitations: linesToArray(data.limitations),
            knowledgeBase: linesToArray(data.knowledgeBase),
          },
        }),
      });
      if (!res.ok) throw new Error("Failed to create agent");
      const agent = await res.json();
      router.push(`/agents/${agent.id}`);
    } catch {
      setError("Something went wrong creating the agent. Try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                i <= step ? "bg-[var(--color-accent-cyan)] text-[var(--color-void-950)]" : "bg-white/5 text-[var(--color-text-dim)]",
              )}
            >
              {i + 1}
            </div>
            <span className={cn("hidden text-xs sm:inline", i <= step ? "text-[var(--color-text-secondary)]" : "text-[var(--color-text-dim)]")}>
              {s.label}
            </span>
            {i < STEPS.length - 1 && <div className={cn("h-px flex-1", i < step ? "bg-[var(--color-accent-cyan)]/50" : "bg-[var(--color-glass-border)]")} />}
          </div>
        ))}
      </div>

      <GlassCard className="overflow-hidden p-6">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {step === 0 && <StepBasics data={data} onChange={onChange} />}
          {step === 1 && <StepIdentity data={data} onChange={onChange} />}
          {step === 2 && <StepIntelligence data={data} onChange={onChange} />}
          {step === 3 && <StepReview data={data} />}
        </motion.div>

        {error && <p className="mt-4 text-sm text-[var(--color-accent-red)]">{error}</p>}

        <div className="mt-8 flex items-center justify-between border-t border-[var(--color-glass-border)] pt-5">
          <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={!canProceed}>
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting}>
              <Sparkles className="h-4 w-4" />
              {submitting ? "Bringing agent online…" : "Create agent"}
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
