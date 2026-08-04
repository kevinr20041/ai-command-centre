import { NextResponse } from "next/server";
import { sendDiscordNotification, isDiscordConfigured } from "@/lib/discord";

export async function POST() {
  if (!isDiscordConfigured()) {
    return NextResponse.json({ ok: false, error: "DISCORD_WEBHOOK_URL is not set" }, { status: 400 });
  }

  const result = await sendDiscordNotification({
    category: "agent_update",
    title: "System",
    message: "This is a test message from your AI Command Centre.",
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: `Discord responded with status ${result.status ?? "unknown"}` }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
