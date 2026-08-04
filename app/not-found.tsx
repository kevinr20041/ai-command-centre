import Link from "next/link";
import { Cpu } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-command-centre flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <Cpu className="h-10 w-10 text-[var(--color-accent-cyan)]" />
      <h1 className="font-display text-2xl font-semibold text-[var(--color-text-primary)]">Signal lost</h1>
      <p className="max-w-sm text-sm text-[var(--color-text-muted)]">That agent or page doesn&apos;t exist in this command centre.</p>
      <Link href="/">
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  );
}
