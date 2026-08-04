import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import { notify } from "@/lib/notify";
import type { AgentStatus } from "@/lib/types";

const VALID_STATUSES: AgentStatus[] = ["working", "idle", "error", "paused"];

export async function PATCH(request: Request, { params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  const existing = await repository.getAgent(agentId);
  if (!existing) return NextResponse.json({ error: "Agent not found" }, { status: 404 });

  const { status } = await request.json();
  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const wasError = existing.status === "error";
  const agent = await repository.updateAgentStatus(agentId, status);

  if (status === "error" && !wasError) {
    await notify({
      agentId: agent.id,
      category: "urgent",
      title: agent.name,
      message: "Ran into a problem and needs attention.",
    });
  }

  return NextResponse.json(agent);
}
