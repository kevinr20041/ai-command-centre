export type AgentStatus = "working" | "idle" | "error" | "paused";

export interface AgentIdentity {
  mission: string;
  personality: string;
  skills: string[];
}

export interface AgentIntelligence {
  instructions: string;
  goals: string[];
  rules: string[];
  limitations: string[];
  knowledgeBase: string[];
}

export interface AgentConnection {
  id: string;
  agentId: string;
  name: string;
  kind: "api" | "webhook" | "tool" | "platform";
  status: "connected" | "disconnected" | "error";
  configuredAt?: string | null;
  metadata?: Record<string, string>;
}

export interface Agent {
  id: string;
  type: string;
  name: string;
  purpose: string;
  description: string;
  icon?: string;
  color?: string;
  status: AgentStatus;
  createdAt: string;
  updatedAt: string;

  identity: AgentIdentity;
  intelligence: AgentIntelligence;

  currentTaskId?: string | null;
  lastActiveAt?: string | null;
  nextScheduledAt?: string | null;

  connections: AgentConnection[];

  /** Free-form structured config for extension-specific panels (e.g. YouTube niche/tone/etc). */
  config?: Record<string, unknown>;
}

export interface CreateAgentInput {
  type: string;
  name: string;
  purpose: string;
  description: string;
  icon?: string;
  color?: string;
  identity: AgentIdentity;
  intelligence: AgentIntelligence;
  config?: Record<string, unknown>;
}
