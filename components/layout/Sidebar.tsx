"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, Bot, CalendarDays, Bell, Settings, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/agents", label: "Agents", icon: Bot },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30 border-r border-[var(--color-glass-border)] bg-[var(--color-void-900)]/80 backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-cyan)]/10 border border-[var(--color-accent-cyan)]/30">
          <Cpu className="h-4.5 w-4.5 text-[var(--color-accent-cyan)]" />
        </div>
        <div>
          <p className="font-display text-sm font-semibold leading-tight text-[var(--color-text-primary)]">AI Command</p>
          <p className="font-display text-sm font-semibold leading-tight text-[var(--color-text-primary)]">Centre</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl border border-[var(--color-accent-cyan)]/25 bg-[var(--color-accent-cyan)]/8"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <Icon className="relative z-10 h-4.5 w-4.5" />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 pb-6 pt-4">
        <div className="rounded-xl border border-[var(--color-glass-border)] bg-white/[0.03] px-3.5 py-3">
          <p className="text-[11px] uppercase tracking-wider text-[var(--color-text-dim)]">Workforce status</p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">All systems nominal</p>
        </div>
      </div>
    </aside>
  );
}
