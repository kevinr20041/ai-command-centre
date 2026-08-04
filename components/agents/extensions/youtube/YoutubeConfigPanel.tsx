"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ShieldCheck } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Field, TextInput, TextArea } from "@/components/forms/NewAgentWizard/Field";
import { linesToArray } from "@/components/forms/NewAgentWizard/types";
import type { Agent } from "@/lib/types";

interface YoutubeConfig {
  niche: string;
  audience: string;
  videoStyle: string;
  brandIdentity: string;
  toneOfVoice: string;
  topicsAllowed: string[];
  topicsForbidden: string[];
  competitors: string[];
  uploadFrequency: string;
  goals: string;
  successMetrics: string;
}

const EMPTY_CONFIG: YoutubeConfig = {
  niche: "",
  audience: "",
  videoStyle: "",
  brandIdentity: "",
  toneOfVoice: "",
  topicsAllowed: [],
  topicsForbidden: [],
  competitors: [],
  uploadFrequency: "",
  goals: "",
  successMetrics: "",
};

function toFormState(config: Agent["config"]) {
  const c = { ...EMPTY_CONFIG, ...(config as Partial<YoutubeConfig>) };
  return {
    niche: c.niche,
    audience: c.audience,
    videoStyle: c.videoStyle,
    brandIdentity: c.brandIdentity,
    toneOfVoice: c.toneOfVoice,
    topicsAllowed: (c.topicsAllowed ?? []).join("\n"),
    topicsForbidden: (c.topicsForbidden ?? []).join("\n"),
    competitors: (c.competitors ?? []).join("\n"),
    uploadFrequency: c.uploadFrequency,
    goals: c.goals,
    successMetrics: c.successMetrics,
  };
}

export default function YoutubeConfigPanel({ agent }: { agent: Agent }) {
  const router = useRouter();
  const [form, setForm] = useState(toFormState(agent.config));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (patch: Partial<typeof form>) => {
    setSaved(false);
    setForm((prev) => ({ ...prev, ...patch }));
  };

  async function handleSave() {
    setSaving(true);
    const config: YoutubeConfig = {
      niche: form.niche,
      audience: form.audience,
      videoStyle: form.videoStyle,
      brandIdentity: form.brandIdentity,
      toneOfVoice: form.toneOfVoice,
      topicsAllowed: linesToArray(form.topicsAllowed),
      topicsForbidden: linesToArray(form.topicsForbidden),
      competitors: linesToArray(form.competitors),
      uploadFrequency: form.uploadFrequency,
      goals: form.goals,
      successMetrics: form.successMetrics,
    };
    await fetch(`/api/agents/${agent.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ config }),
    });
    setSaving(false);
    setSaved(true);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <GlassCard className="flex items-start gap-3 border-[var(--color-accent-cyan)]/25 p-4">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" />
        <p className="text-xs text-[var(--color-text-secondary)]">
          This agent only works within what you configure here. It stops at the upload checkpoint for your approval — it never publishes on its own.
        </p>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Niche">
          <TextInput value={form.niche} onChange={(e) => update({ niche: e.target.value })} />
        </Field>
        <Field label="Target audience">
          <TextInput value={form.audience} onChange={(e) => update({ audience: e.target.value })} />
        </Field>
        <Field label="Video style">
          <TextInput value={form.videoStyle} onChange={(e) => update({ videoStyle: e.target.value })} />
        </Field>
        <Field label="Brand identity">
          <TextInput value={form.brandIdentity} onChange={(e) => update({ brandIdentity: e.target.value })} />
        </Field>
        <Field label="Tone of voice">
          <TextInput value={form.toneOfVoice} onChange={(e) => update({ toneOfVoice: e.target.value })} />
        </Field>
        <Field label="Upload frequency">
          <TextInput value={form.uploadFrequency} onChange={(e) => update({ uploadFrequency: e.target.value })} />
        </Field>
        <Field label="Topics allowed" hint="one per line">
          <TextArea value={form.topicsAllowed} onChange={(e) => update({ topicsAllowed: e.target.value })} />
        </Field>
        <Field label="Topics forbidden" hint="one per line">
          <TextArea value={form.topicsForbidden} onChange={(e) => update({ topicsForbidden: e.target.value })} />
        </Field>
        <Field label="Competitors" hint="one per line">
          <TextArea value={form.competitors} onChange={(e) => update({ competitors: e.target.value })} />
        </Field>
        <Field label="Goals">
          <TextArea value={form.goals} onChange={(e) => update({ goals: e.target.value })} />
        </Field>
        <Field label="Success metrics">
          <TextArea value={form.successMetrics} onChange={(e) => update({ successMetrics: e.target.value })} />
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving}>
          <Save className="h-4 w-4" />
          {saving ? "Saving…" : "Save config"}
        </Button>
        {saved && <span className="text-xs text-[var(--color-accent-mint)]">Saved.</span>}
      </div>
    </div>
  );
}
