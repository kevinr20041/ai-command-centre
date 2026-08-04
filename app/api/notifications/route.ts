import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import { notify } from "@/lib/notify";
import type { NotificationCategory } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") as NotificationCategory | null) ?? undefined;
  const agentId = searchParams.get("agentId") ?? undefined;
  const notifications = await repository.listNotifications({ category, agentId });
  return NextResponse.json(notifications);
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body?.title || !body?.message || !body?.category) {
    return NextResponse.json({ error: "title, message and category are required" }, { status: 400 });
  }
  const notification = await notify(body);
  return NextResponse.json(notification, { status: 201 });
}
