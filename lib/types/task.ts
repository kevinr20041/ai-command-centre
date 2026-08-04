export type TaskStatus = "upcoming" | "in_progress" | "completed" | "blocked" | "failed";

export interface Task {
  id: string;
  agentId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: string;
  dueAt?: string | null;
  completedAt?: string | null;
  /** e.g. 'script' for a YouTube-type agent's pipeline. Null for non-pipeline agent types. */
  pipelineStage?: string | null;
  valueGenerated?: number | null;
  timeSavedMinutes?: number | null;
}

export interface CreateTaskInput {
  agentId: string;
  title: string;
  description?: string;
  status?: TaskStatus;
  dueAt?: string | null;
  pipelineStage?: string | null;
}
