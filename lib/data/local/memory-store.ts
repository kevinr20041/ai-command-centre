import agentsSeed from "@/lib/data/local/seed/agents.json";
import tasksSeed from "@/lib/data/local/seed/tasks.json";
import scheduleSeed from "@/lib/data/local/seed/schedule.json";
import memorySeed from "@/lib/data/local/seed/memory.json";
import notificationsSeed from "@/lib/data/local/seed/notifications.json";
import metricsSeed from "@/lib/data/local/seed/metrics.json";
import { StoreEngine, type StoreState } from "@/lib/data/local/engine";
import type { Agent, MemoryEntry, Notification, PerformanceMetric, ScheduleEntry, Task } from "@/lib/types";

/**
 * Pure in-memory backend, used automatically in production (Vercel has no
 * persistent writable disk). Kept alive on `globalThis` for the lifetime of
 * one warm serverless instance — new agents created via the live UI persist
 * for that instance but reset on redeploy or cold start. This trade-off is
 * surfaced to the user on the Settings page, not hidden.
 */
declare global {
  var __aiCommandCentreMemoryState: StoreState | undefined;
}

// Deep-clone the imported seed JSON so mutations never touch the cached module objects.
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));

function freshState(): StoreState {
  return {
    agents: clone(agentsSeed) as Agent[],
    tasks: clone(tasksSeed) as Task[],
    schedule: clone(scheduleSeed) as ScheduleEntry[],
    memory: clone(memorySeed) as MemoryEntry[],
    notifications: clone(notificationsSeed) as Notification[],
    metrics: clone(metricsSeed) as PerformanceMetric[],
  };
}

export function getMemoryStore(): StoreEngine {
  if (!globalThis.__aiCommandCentreMemoryState) {
    globalThis.__aiCommandCentreMemoryState = freshState();
  }
  return new StoreEngine(globalThis.__aiCommandCentreMemoryState);
}
