import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import { notify } from "@/lib/notify";

export async function PATCH(request: Request, { params }: { params: Promise<{ taskId: string }> }) {
  const { taskId } = await params;
  const existing = await repository.getTask(taskId);
  if (!existing) return NextResponse.json({ error: "Task not found" }, { status: 404 });

  const patch = await request.json();
  const wasCompleted = existing.status === "completed";
  const patchWithTimestamp =
    patch.status === "completed" && !wasCompleted ? { ...patch, completedAt: new Date().toISOString() } : patch;

  const task = await repository.updateTask(taskId, patchWithTimestamp);

  if (task.status === "completed" && !wasCompleted) {
    const agent = await repository.getAgent(task.agentId);
    await notify({
      agentId: task.agentId,
      category: "task_completed",
      title: agent?.name ?? "Agent",
      message: task.title,
    });
  }

  return NextResponse.json(task);
}
