export type MemoryCategory =
  | "decision"
  | "strategy_success"
  | "strategy_failure"
  | "preference"
  | "goal"
  | "fact";

export interface MemoryEntry {
  id: string;
  agentId: string;
  category: MemoryCategory;
  content: string;
  importance: "low" | "medium" | "high";
  createdAt: string;
}

export interface CreateMemoryInput {
  agentId: string;
  category: MemoryCategory;
  content: string;
  importance?: "low" | "medium" | "high";
}
