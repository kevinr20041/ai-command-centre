"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { YOUTUBE_PIPELINE_STAGES } from "@/lib/types";
import type { Agent, Task } from "@/lib/types";

function resolveCurrentStageOrder(tasks: Task[]): number {
  const inProgress = tasks.find((t) => t.status === "in_progress" && t.pipelineStage);
  if (inProgress) {
    const stage = YOUTUBE_PIPELINE_STAGES.find((s) => s.key === inProgress.pipelineStage);
    if (stage) return stage.order;
  }
  const completedOrders = tasks
    .filter((t) => t.status === "completed" && t.pipelineStage)
    .map((t) => YOUTUBE_PIPELINE_STAGES.find((s) => s.key === t.pipelineStage)?.order ?? -1);
  const furthest = Math.max(-1, ...completedOrders);
  return furthest + 1;
}

export default function YoutubePipelineView({ tasks }: { agent: Agent; tasks: Task[] }) {
  const currentOrder = resolveCurrentStageOrder(tasks);

  return (
    <GlassCard glow className="p-5">
      <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-dim)]">Production pipeline</p>
      <div className="mt-4 flex items-center overflow-x-auto pb-1">
        {YOUTUBE_PIPELINE_STAGES.map((stage, i) => {
          const done = stage.order < currentOrder;
          const active = stage.order === currentOrder;
          return (
            <div key={stage.key} className="flex shrink-0 items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                    done && "border-[var(--color-accent-mint)] bg-[var(--color-accent-mint)]/15 text-[var(--color-accent-mint)]",
                    active && "border-[var(--color-accent-cyan)] bg-[var(--color-accent-cyan)]/15 text-[var(--color-accent-cyan)]",
                    !done && !active && "border-[var(--color-glass-border)] bg-white/[0.02] text-[var(--color-text-dim)]",
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : i + 1}
                  {active && (
                    <motion.span
                      className="absolute h-8 w-8 rounded-full border border-[var(--color-accent-cyan)]"
                      animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                </div>
                <span className={cn("w-16 text-center text-[10px]", active ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-dim)]")}>
                  {stage.label}
                </span>
              </div>
              {i < YOUTUBE_PIPELINE_STAGES.length - 1 && (
                <div className={cn("mx-1 h-px w-6", done ? "bg-[var(--color-accent-mint)]/50" : "bg-[var(--color-glass-border)]")} />
              )}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
