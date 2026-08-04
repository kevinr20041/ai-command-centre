import { NextResponse } from "next/server";
import { repository } from "@/lib/data";
import { notify } from "@/lib/notify";

/** Rolls up today's activity into one report notification. Not scheduled yet — call manually or wire to a future Vercel Cron job. */
export async function POST() {
  const [agents, tasks] = await Promise.all([repository.listAgents(), repository.listTasks()]);

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const completedToday = tasks.filter((t) => t.status === "completed" && t.completedAt && new Date(t.completedAt) >= startOfDay);
  const workingNow = agents.filter((a) => a.status === "working").length;
  const problems = agents.filter((a) => a.status === "error").length;

  const message = [
    `${workingNow} agent${workingNow === 1 ? "" : "s"} active`,
    `${completedToday.length} task${completedToday.length === 1 ? "" : "s"} completed today`,
    problems > 0 ? `${problems} agent${problems === 1 ? "" : "s"} need attention` : "no problems detected",
  ].join(", ");

  const notification = await notify({
    category: "daily_report",
    title: "System",
    message: `Daily AI report — ${message}.`,
  });

  return NextResponse.json(notification, { status: 201 });
}
