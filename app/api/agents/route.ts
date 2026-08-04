import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import { getAgentTypeDef } from "@/lib/agent-types";
import type { CreateAgentInput } from "@/lib/types";

export async function GET() {
  const agents = await repository.listAgents();
  return NextResponse.json(agents);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body?.name || !body?.type || !body?.purpose) {
    return NextResponse.json({ error: "name, type and purpose are required" }, { status: 400 });
  }

  const typeDef = getAgentTypeDef(body.type);

  const input: CreateAgentInput = {
    type: body.type,
    name: body.name,
    purpose: body.purpose,
    description: body.description || "",
    icon: typeDef.icon,
    identity: {
      mission: body.identity?.mission || "",
      personality: body.identity?.personality || "",
      skills: body.identity?.skills || [],
    },
    intelligence: {
      instructions: body.intelligence?.instructions || "",
      goals: body.intelligence?.goals || [],
      rules: body.intelligence?.rules || [],
      limitations: body.intelligence?.limitations || [],
      knowledgeBase: body.intelligence?.knowledgeBase || [],
    },
    config: body.config || {},
  };

  const agent = await repository.createAgent(input);
  return NextResponse.json(agent, { status: 201 });
}
