export type ScheduleRecurrence = "once" | "daily" | "weekly" | "monthly";

export interface ScheduleEntry {
  id: string;
  agentId: string;
  title: string;
  startsAt: string;
  endsAt?: string | null;
  recurrence: ScheduleRecurrence;
  taskId?: string | null;
}

export interface CreateScheduleInput {
  agentId: string;
  title: string;
  startsAt: string;
  endsAt?: string | null;
  recurrence?: ScheduleRecurrence;
  taskId?: string | null;
}
