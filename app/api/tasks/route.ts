import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import type { TaskStatus } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const agentId = searchParams.get("agentId") ?? undefined;
  const status = (searchParams.get("status") as TaskStatus | null) ?? undefined;
  const tasks = await repository.listTasks({ agentId, status });
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body?.agentId || !body?.title) {
    return NextResponse.json({ error: "agentId and title are required" }, { status: 400 });
  }
  const task = await repository.createTask(body);
  return NextResponse.json(task, { status: 201 });
}
