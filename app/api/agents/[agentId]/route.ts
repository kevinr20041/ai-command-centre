import { NextResponse } from "next/server";
import { repository } from "@/lib/data";

export async function GET(_request: Request, { params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  const agent = await repository.getAgent(agentId);
  if (!agent) return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  return NextResponse.json(agent);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  const existing = await repository.getAgent(agentId);
  if (!existing) return NextResponse.json({ error: "Agent not found" }, { status: 404 });

  const patch = await request.json();
  const agent = await repository.updateAgent(agentId, patch);
  return NextResponse.json(agent);
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  await repository.deleteAgent(agentId);
  return NextResponse.json({ ok: true });
}
