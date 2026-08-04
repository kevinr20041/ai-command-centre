import type { Notification, NotificationCategory } from "@/lib/types";

interface DiscordEmbed {
  title: string;
  description?: string;
  color: number;
  fields?: { name: string; value: string; inline?: boolean }[];
  timestamp: string;
  footer?: { text: string };
}

const CATEGORY_COLOR: Record<NotificationCategory, number> = {
  urgent: 0xfb6f81,
  error: 0x991b1b,
  task_completed: 0x3ee8a8,
  daily_report: 0x5b9dff,
  agent_update: 0xa48bfa,
  performance_report: 0xf7c04a,
};

const CATEGORY_LABEL: Record<NotificationCategory, string> = {
  urgent: "Urgent",
  error: "Error",
  task_completed: "Task completed",
  daily_report: "Daily report",
  agent_update: "Agent update",
  performance_report: "Performance report",
};

/**
 * Posts a one-way notification to the Discord channel behind DISCORD_WEBHOOK_URL.
 * No bot, no bidirectional connection — this is the only Discord integration point.
 * Returns { ok: false, skipped: true } if no webhook is configured, so callers
 * can create the notification record regardless of whether Discord is wired up.
 */
export async function sendDiscordNotification(
  n: Pick<Notification, "category" | "title" | "message">,
): Promise<{ ok: boolean; skipped?: boolean; status?: number }> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return { ok: false, skipped: true };

  const embed: DiscordEmbed = {
    title: n.title,
    description: n.message,
    color: CATEGORY_COLOR[n.category],
    timestamp: new Date().toISOString(),
    footer: { text: CATEGORY_LABEL[n.category] },
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] }),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}

export function isDiscordConfigured(): boolean {
  return Boolean(process.env.DISCORD_WEBHOOK_URL);
}
