import type { DataRepository } from "@/lib/data/repository";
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

export interface StoreState {
  agents: Agent[];
  tasks: Task[];
  schedule: ScheduleEntry[];
  memory: MemoryEntry[];
  notifications: Notification[];
  metrics: PerformanceMetric[];
}

const newId = (prefix: string) =>
  `${prefix}-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8)}`;

/**
 * Shared CRUD logic over an in-memory StoreState, used by both the fs-backed
 * and pure in-memory implementations. `onChange` is called after every
 * mutation so a persistence layer (or nothing, for pure memory) can hook in.
 */
export class StoreEngine implements DataRepository {
  constructor(
    private state: StoreState,
    private onChange: (state: StoreState) => void = () => {},
  ) {}

  private touch() {
    this.onChange(this.state);
  }

  async listAgents(): Promise<Agent[]> {
    return [...this.state.agents];
  }

  async getAgent(id: string): Promise<Agent | null> {
    return this.state.agents.find((a) => a.id === id) ?? null;
  }

  async createAgent(input: CreateAgentInput): Promise<Agent> {
    const now = new Date().toISOString();
    const agent: Agent = {
      id: newId("agent"),
      type: input.type,
      name: input.name,
      purpose: input.purpose,
      description: input.description,
      icon: input.icon,
      color: input.color,
      status: "idle",
      createdAt: now,
      updatedAt: now,
      identity: input.identity,
      intelligence: input.intelligence,
      currentTaskId: null,
      lastActiveAt: null,
      nextScheduledAt: null,
      connections: [],
      config: input.config ?? {},
    };
    this.state.agents.push(agent);
    this.touch();
    return agent;
  }

  async updateAgent(id: string, patch: Partial<Agent>): Promise<Agent> {
    const idx = this.state.agents.findIndex((a) => a.id === id);
    if (idx === -1) throw new Error(`Agent not found: ${id}`);
    const updated: Agent = {
      ...this.state.agents[idx],
      ...patch,
      id: this.state.agents[idx].id,
      updatedAt: new Date().toISOString(),
    };
    this.state.agents[idx] = updated;
    this.touch();
    return updated;
  }

  async updateAgentStatus(id: string, status: AgentStatus): Promise<Agent> {
    return this.updateAgent(id, { status, lastActiveAt: new Date().toISOString() });
  }

  async deleteAgent(id: string): Promise<void> {
    this.state.agents = this.state.agents.filter((a) => a.id !== id);
    this.touch();
  }

  async listTasks(filter?: { agentId?: string; status?: TaskStatus }): Promise<Task[]> {
    return this.state.tasks.filter(
      (t) =>
        (!filter?.agentId || t.agentId === filter.agentId) &&
        (!filter?.status || t.status === filter.status),
    );
  }

  async getTask(id: string): Promise<Task | null> {
    return this.state.tasks.find((t) => t.id === id) ?? null;
  }

  async createTask(input: CreateTaskInput): Promise<Task> {
    const task: Task = {
      id: newId("task"),
      agentId: input.agentId,
      title: input.title,
      description: input.description,
      status: input.status ?? "upcoming",
      createdAt: new Date().toISOString(),
      dueAt: input.dueAt ?? null,
      completedAt: null,
      pipelineStage: input.pipelineStage ?? null,
      valueGenerated: null,
      timeSavedMinutes: null,
    };
    this.state.tasks.push(task);
    this.touch();
    return task;
  }

  async updateTask(id: string, patch: Partial<Task>): Promise<Task> {
    const idx = this.state.tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error(`Task not found: ${id}`);
    const updated: Task = { ...this.state.tasks[idx], ...patch, id: this.state.tasks[idx].id };
    this.state.tasks[idx] = updated;
    this.touch();
    return updated;
  }

  async listSchedule(range?: { from?: string; to?: string }): Promise<ScheduleEntry[]> {
    return this.state.schedule.filter(
      (s) =>
        (!range?.from || s.startsAt >= range.from) && (!range?.to || s.startsAt <= range.to),
    );
  }

  async createSchedule(input: CreateScheduleInput): Promise<ScheduleEntry> {
    const entry: ScheduleEntry = {
      id: newId("sched"),
      agentId: input.agentId,
      title: input.title,
      startsAt: input.startsAt,
      endsAt: input.endsAt ?? null,
      recurrence: input.recurrence ?? "once",
      taskId: input.taskId ?? null,
    };
    this.state.schedule.push(entry);
    this.touch();
    return entry;
  }

  async listMemory(agentId: string): Promise<MemoryEntry[]> {
    return this.state.memory.filter((m) => m.agentId === agentId);
  }

  async addMemory(input: CreateMemoryInput): Promise<MemoryEntry> {
    const entry: MemoryEntry = {
      id: newId("mem"),
      agentId: input.agentId,
      category: input.category,
      content: input.content,
      importance: input.importance ?? "medium",
      createdAt: new Date().toISOString(),
    };
    this.state.memory.push(entry);
    this.touch();
    return entry;
  }

  async listNotifications(filter?: {
    category?: NotificationCategory;
    agentId?: string;
  }): Promise<Notification[]> {
    return [...this.state.notifications]
      .filter(
        (n) =>
          (!filter?.category || n.category === filter.category) &&
          (!filter?.agentId || n.agentId === filter.agentId),
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async createNotification(input: CreateNotificationInput): Promise<Notification> {
    const notification: Notification = {
      id: newId("notif"),
      agentId: input.agentId ?? null,
      category: input.category,
      title: input.title,
      message: input.message,
      createdAt: new Date().toISOString(),
      dispatchedToDiscord: false,
      dispatchedAt: null,
    };
    this.state.notifications.push(notification);
    this.touch();
    return notification;
  }

  async markNotificationDispatched(id: string): Promise<void> {
    const idx = this.state.notifications.findIndex((n) => n.id === id);
    if (idx === -1) return;
    this.state.notifications[idx] = {
      ...this.state.notifications[idx],
      dispatchedToDiscord: true,
      dispatchedAt: new Date().toISOString(),
    };
    this.touch();
  }

  async listMetrics(agentId: string, range?: { from?: string; to?: string }): Promise<PerformanceMetric[]> {
    return this.state.metrics.filter(
      (m) =>
        m.agentId === agentId &&
        (!range?.from || m.date >= range.from) &&
        (!range?.to || m.date <= range.to),
    );
  }

  async listAllMetrics(): Promise<PerformanceMetric[]> {
    return [...this.state.metrics];
  }
}
