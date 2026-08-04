"use client";

import { motion } from "framer-motion";
import { CircleCheck, TriangleAlert, FileText, Bot, Gauge, Bell } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { formatRelativeTime } from "@/lib/utils";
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

export default function LiveActivityFeed({ notifications }: { notifications: Notification[] }) {
  return (
    <GlassCard className="flex h-full flex-col p-5">
      <div className="mb-1 flex items-center gap-2">
        <Bell className="h-4 w-4 text-[var(--color-accent-cyan)]" />
        <h3 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">Live activity</h3>
        <span className="relative ml-auto flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-accent-mint)] opacity-60" />
          <span className="absolute inset-0 rounded-full bg-[var(--color-accent-mint)]" />
        </span>
      </div>
      <ul className="mt-3 flex-1 space-y-1 overflow-y-auto">
        {notifications.length === 0 && <li className="text-sm text-[var(--color-text-muted)]">No activity yet.</li>}
        {notifications.map((n, i) => {
          const Icon = CATEGORY_ICON[n.category];
          const color = CATEGORY_COLOR[n.category];
          return (
            <motion.li
              key={n.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-xl border border-transparent px-2.5 py-2.5 transition-colors hover:border-[var(--color-glass-border)] hover:bg-white/[0.03]"
            >
              <div
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)` }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[var(--color-text-primary)]">{n.title}</p>
                <p className="line-clamp-2 text-xs text-[var(--color-text-muted)]">{n.message}</p>
                <p className="mt-0.5 text-[10px] text-[var(--color-text-dim)]">{formatRelativeTime(n.createdAt)}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </GlassCard>
  );
}
