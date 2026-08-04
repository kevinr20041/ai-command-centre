import { Bot, Zap, ListChecks, Clock } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import StatTile from "@/components/dashboard/StatTile";
import AgentOverviewCard from "@/components/dashboard/AgentOverviewCard";
import LiveActivityFeed from "@/components/dashboard/LiveActivityFeed";
import { repository } from "@/lib/data";

// Agent/task/notification data is mutable at runtime (created via the UI) — never prerender this page statically.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [agents, tasks, notifications, metrics] = await Promise.all([
    repository.listAgents(),
    repository.listTasks(),
    repository.listNotifications(),
    repository.listAllMetrics(),
  ]);

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const agentCards = agents.map((agent) => {
    const agentTasks = tasks.filter((t) => t.agentId === agent.id);
    const currentTask = agent.currentTaskId ? (agentTasks.find((t) => t.id === agent.currentTaskId) ?? null) : null;
    const completedToday = agentTasks.filter(
      (t) => t.status === "completed" && t.completedAt && new Date(t.completedAt) >= startOfDay,
    );
    const upcoming = agentTasks.filter((t) => t.status === "upcoming");
    const problems = agentTasks.filter((t) => t.status === "failed" || t.status === "blocked").length;

    const agentMetrics = metrics.filter((m) => m.agentId === agent.id);
    const latestMetric = [...agentMetrics].sort((a, b) => b.date.localeCompare(a.date))[0];
    const timeSavedMinutes = agentMetrics.reduce((sum, m) => sum + m.timeSavedMinutes, 0);
    const valueGenerated = agentMetrics.reduce((sum, m) => sum + m.valueGenerated, 0);

    return {
      agent,
      currentTask,
      completedToday,
      upcoming,
      problems,
      performanceScore: latestMetric?.performanceScore ?? 0,
      timeSavedMinutes,
      valueGenerated,
    };
  });

  const workingNow = agents.filter((a) => a.status === "working").length;
  const tasksCompletedToday = agentCards.reduce((sum, c) => sum + c.completedToday.length, 0);
  const totalTimeSavedHours = Math.round(metrics.reduce((sum, m) => sum + m.timeSavedMinutes, 0) / 60);

  return (
    <PageShell>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatTile label="Active agents" value={agents.length} icon={Bot} accent="var(--color-accent-cyan)" />
        <StatTile label="Working right now" value={workingNow} icon={Zap} accent="var(--color-accent-mint)" />
        <StatTile label="Tasks completed today" value={tasksCompletedToday} icon={ListChecks} accent="var(--color-accent-violet)" />
        <StatTile label="Hours saved (all-time)" value={totalTimeSavedHours} suffix="h" icon={Clock} accent="var(--color-accent-amber)" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {agentCards.map((card, i) => (
            <AgentOverviewCard
              key={card.agent.id}
              agent={card.agent}
              currentTask={card.currentTask}
              completedToday={card.completedToday}
              upcoming={card.upcoming}
              problems={card.problems}
              performanceScore={card.performanceScore}
              timeSavedMinutes={card.timeSavedMinutes}
              valueGenerated={card.valueGenerated}
              index={i}
            />
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:h-fit">
          <LiveActivityFeed notifications={notifications.slice(0, 10)} />
        </div>
      </div>
    </PageShell>
  );
}
