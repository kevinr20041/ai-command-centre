import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</span>
      {hint && <span className="ml-2 text-[10px] text-[var(--color-text-dim)]">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const fieldClass =
  "w-full rounded-xl border border-[var(--color-glass-border)] bg-white/[0.03] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-dim)] focus:border-[var(--color-accent-cyan)]/50";

export function TextInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(fieldClass, className)} />;
}

export function TextArea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(fieldClass, "min-h-24 resize-y", className)} />;
}
