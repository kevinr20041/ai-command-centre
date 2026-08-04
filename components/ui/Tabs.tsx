"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Tab {
  key: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (key: string) => void;
  layoutId: string;
}

export default function Tabs({ tabs, active, onChange, layoutId }: TabsProps) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl border border-[var(--color-glass-border)] bg-[var(--color-glass-surface)] p-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
            active === tab.key ? "text-[var(--color-void-950)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
          )}
        >
          {active === tab.key && (
            <motion.span
              layoutId={layoutId}
              className="absolute inset-0 rounded-lg bg-[var(--color-accent-cyan)]"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
