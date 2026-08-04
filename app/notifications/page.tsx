import PageShell from "@/components/layout/PageShell";
import NotificationsFeed from "@/components/notifications/NotificationsFeed";
import { repository } from "@/lib/data";

// Notifications are created at runtime via API routes — never prerender this page statically.
export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const notifications = await repository.listNotifications();
  return (
    <PageShell>
      <NotificationsFeed notifications={notifications} />
    </PageShell>
  );
}
