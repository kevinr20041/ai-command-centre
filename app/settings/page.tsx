import { MessageSquare, Database, ShieldCheck } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import DiscordTestButton from "@/components/settings/DiscordTestButton";
import { isDiscordConfigured } from "@/lib/discord";
import { dataBackendName } from "@/lib/data";

export default function SettingsPage() {
  const configured = isDiscordConfigured();

  return (
    <PageShell>
      <div className="space-y-4">
        <GlassCard className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-glass-border)] bg-white/[0.04]">
              <MessageSquare className="h-5 w-5 text-[var(--color-accent-violet)]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">Discord notifications</h3>
                <Badge tone={configured ? "mint" : "amber"}>{configured ? "Connected" : "Not configured"}</Badge>
              </div>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-text-muted)]">
                One-way only — agents post updates to a Discord channel via an incoming webhook. There is no bot and agents can&apos;t read
                replies. {!configured && "Set DISCORD_WEBHOOK_URL in your environment to enable this."}
              </p>
              <div className="mt-3">
                <DiscordTestButton configured={configured} />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-glass-border)] bg-white/[0.04]">
              <Database className="h-5 w-5 text-[var(--color-accent-cyan)]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">Data backend</h3>
                <Badge tone={dataBackendName === "fs" ? "mint" : "amber"}>{dataBackendName === "fs" ? "Local file storage" : "In-memory (demo)"}</Badge>
              </div>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-text-muted)]">
                {dataBackendName === "fs"
                  ? "Running locally — every agent, task and notification you create is written to plain JSON files in this project and persists across restarts."
                  : "Running on Vercel without a database yet — new agents you create will work for this session but reset on the next deploy or cold start. Connect a real database (e.g. Supabase) to make this permanent."}
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-glass-border)] bg-white/[0.04]">
              <ShieldCheck className="h-5 w-5 text-[var(--color-accent-mint)]" />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">Control</h3>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-text-muted)]">
                No agent in this command centre takes irreversible action on its own — publishing, sending, or spending always stops at a
                checkpoint for your approval.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </PageShell>
  );
}
