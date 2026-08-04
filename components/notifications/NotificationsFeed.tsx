"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CircleCheck, TriangleAlert, FileText, Bot, Gauge, Check } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";
import { cn, formatDateTime } from "@/lib/utils";
import type { Notification, NotificationCategory } from "@/lib/types";

const CATEGORY_ICON: Record<NotificationCategory, typeof CircleCheck> = {
  task_completed: CircleCheck,
  urgent: TriangleAlert,
  error: TriangleAlert,
  daily_report: FileText,
  agent_update: Bot,
  performance_report: Gauge,
};

const CATEGORY_COLOR: Record<NotificationCategory, string> = {
  task_completed: "var(--color-accent-mint)",
  urgent: "var(--color-accent-red)",
  error: "var(--color-accent-red)",
  daily_report: "var(--color-accent-blue)",
  agent_update: "var(--color-accent-violet)",
  performance_report: "var(--color-accent-amber)",
};

const CATEGORY_LABEL: Record<NotificationCategory, string> = {
  task_completed: "Completed",
  urgent: "Urgent",
  error: "Errors",
  daily_report: "Daily reports",
  agent_update: "Agent updates",
  performance_report: "Performance",
};

const CATEGORIES = Object.keys(CATEGORY_LABEL) as NotificationCategory[];

export default function NotificationsFeed({ notifications }: { notifications: Notification[] }) {
  const [filter, setFilter] = useState<NotificationCategory | "all">("all");

  const filtered = useMemo(
    () => (filter === "all" ? notifications : notifications.filter((n) => n.category === filter)),
    [notifications, filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
            filter === "all"
              ? "border-[var(--color-accent-cyan)]/40 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)]"
              : "border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
          )}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              filter === c
                ? "border-[var(--color-glass-border-strong)] bg-white/[0.06] text-[var(--color-text-primary)]"
                : "border-[var(--color-glass-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
            )}
            style={filter === c ? { color: CATEGORY_COLOR[c] } : undefined}
          >
            {CATEGORY_LABEL[c]}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-2">
        {filtered.length === 0 && (
          <GlassCard className="p-8 text-center text-sm text-[var(--color-text-muted)]">Nothing here yet.</GlassCard>
        )}
        {filtered.map((n, i) => {
          const Icon = CATEGORY_ICON[n.category];
          const color = CATEGORY_COLOR[n.category];
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.03 }}
            >
              <GlassCard className="flex items-start gap-3.5 border-l-2 p-4" style={{ borderLeftColor: color }}>
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)` }}
                >
                  <Icon className="h-4 w-4" style={{ color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">{n.title}</p>
                    <Badge tone="neutral">{CATEGORY_LABEL[n.category]}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{n.message}</p>
                  <div className="mt-1.5 flex items-center gap-3 text-[10px] text-[var(--color-text-dim)]">
                    <span>{formatDateTime(n.createdAt)}</span>
                    {n.dispatchedToDiscord && (
                      <span className="flex items-center gap-1 text-[var(--color-accent-mint)]">
                        <Check className="h-3 w-3" /> Sent to Discord
                      </span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
