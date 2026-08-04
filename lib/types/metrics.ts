export interface PerformanceMetric {
  id: string;
  agentId: string;
  date: string;
  tasksCompleted: number;
  successRate: number;
  timeSavedMinutes: number;
  valueGenerated: number;
  costIncurred?: number;
  performanceScore: number;
}
