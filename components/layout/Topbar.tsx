"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import Button from "@/components/ui/Button";

const TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "AI Command Centre", subtitle: "Your workforce, live." },
  "/agents": { title: "Agents", subtitle: "Every agent you've deployed." },
  "/agents/new": { title: "New Agent", subtitle: "Bring a new agent online." },
  "/calendar": { title: "Weekly Calendar", subtitle: "Every agent's schedule, in one grid." },
  "/notifications": { title: "Notifications", subtitle: "Everything your agents have reported." },
  "/settings": { title: "Settings", subtitle: "Discord, data backend, and system config." },
};

function resolveTitle(pathname: string) {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith("/agents/")) return { title: "Agent Profile", subtitle: "Full control of this agent." };
  return TITLES["/"];
}

export default function Topbar() {
  const pathname = usePathname();
  const { title, subtitle } = resolveTitle(pathname);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[var(--color-glass-border)] bg-[var(--color-void-950)]/70 px-6 py-5 backdrop-blur-xl md:px-8">
      <div>
        <h1 className="font-display text-xl font-semibold text-[var(--color-text-primary)] md:text-2xl">{title}</h1>
        <p className="text-sm text-[var(--color-text-muted)]">{subtitle}</p>
      </div>
      <Link href="/agents/new">
        <Button className="whitespace-nowrap">
          <Plus className="h-4 w-4" />
          New Agent
        </Button>
      </Link>
    </header>
  );
}
