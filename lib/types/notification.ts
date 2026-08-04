export type NotificationCategory =
  | "urgent"
  | "task_completed"
  | "daily_report"
  | "error"
  | "agent_update"
  | "performance_report";

export interface Notification {
  id: string;
  agentId?: string | null;
  category: NotificationCategory;
  title: string;
  message: string;
  createdAt: string;
  dispatchedToDiscord: boolean;
  dispatchedAt?: string | null;
}

export interface CreateNotificationInput {
  agentId?: string | null;
  category: NotificationCategory;
  title: string;
  message: string;
}
