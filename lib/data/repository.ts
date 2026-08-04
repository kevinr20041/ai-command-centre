import type {
  Agent,
  AgentStatus,
  CreateAgentInput,
  CreateMemoryInput,
  CreateNotificationInput,
  CreateScheduleInput,
  CreateTaskInput,
  MemoryEntry,
  Notification,
  NotificationCategory,
  PerformanceMetric,
  ScheduleEntry,
  Task,
  TaskStatus,
} from "@/lib/types";

/**
 * The single seam between UI/API routes and storage. Every implementation
 * (fs-backed, in-memory, and eventually Supabase) satisfies this interface,
 * so nothing above this layer needs to know which backend is active.
 */
export interface DataRepository {
  listAgents(): Promise<Agent[]>;
  getAgent(id: string): Promise<Agent | null>;
  createAgent(input: CreateAgentInput): Promise<Agent>;
  updateAgent(id: string, patch: Partial<Agent>): Promise<Agent>;
  updateAgentStatus(id: string, status: AgentStatus): Promise<Agent>;
  deleteAgent(id: string): Promise<void>;

  listTasks(filter?: { agentId?: string; status?: TaskStatus }): Promise<Task[]>;
  getTask(id: string): Promise<Task | null>;
  createTask(input: CreateTaskInput): Promise<Task>;
  updateTask(id: string, patch: Partial<Task>): Promise<Task>;

  listSchedule(range?: { from?: string; to?: string }): Promise<ScheduleEntry[]>;
  createSchedule(input: CreateScheduleInput): Promise<ScheduleEntry>;

  listMemory(agentId: string): Promise<MemoryEntry[]>;
  addMemory(input: CreateMemoryInput): Promise<MemoryEntry>;

  listNotifications(filter?: { category?: NotificationCategory; agentId?: string }): Promise<Notification[]>;
  createNotification(input: CreateNotificationInput): Promise<Notification>;
  markNotificationDispatched(id: string): Promise<void>;

  listMetrics(agentId: string, range?: { from?: string; to?: string }): Promise<PerformanceMetric[]>;
  listAllMetrics(): Promise<PerformanceMetric[]>;
}
