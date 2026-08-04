export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const diffMs = Date.now() - new Date(iso).getTime();
  const future = diffMs < 0;
  const absMin = Math.round(Math.abs(diffMs) / 60000);

  const unit = (() => {
    if (absMin < 1) return "just now";
    if (absMin < 60) return `${absMin}m`;
    const absHr = Math.round(absMin / 60);
    if (absHr < 24) return `${absHr}h`;
    const absDay = Math.round(absHr / 24);
    return `${absDay}d`;
  })();

  if (unit === "just now") return unit;
  return future ? `in ${unit}` : `${unit} ago`;
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IE", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}
