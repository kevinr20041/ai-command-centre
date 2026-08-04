import { cn } from "@/lib/utils";
import type { AgentStatus } from "@/lib/types";

const STATUS_STYLE: Record<AgentStatus, string> = {
  working: "bg-[var(--color-accent-mint)] text-[var(--color-accent-mint)]",
  idle: "bg-[var(--color-accent-amber)] text-[var(--color-accent-amber)]",
  error: "bg-[var(--color-accent-red)] text-[var(--color-accent-red)]",
  paused: "bg-[var(--color-text-dim)] text-[var(--color-text-dim)]",
};

interface StatusDotProps {
  status: AgentStatus;
  className?: string;
}

export default function StatusDot({ status, className }: StatusDotProps) {
  return (
    <span className={cn("relative inline-flex h-2.5 w-2.5", className)}>
      <span className={cn("absolute inset-0 rounded-full", STATUS_STYLE[status])} />
      {status === "working" && (
        <span
          className={cn("absolute inset-0 rounded-full animate-[pulse-dot_2.2s_ease-in-out_infinite]", STATUS_STYLE[status])}
        />
      )}
    </span>
  );
}
