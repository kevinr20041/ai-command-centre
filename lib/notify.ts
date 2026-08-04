import { repository } from "@/lib/data";
import { sendDiscordNotification } from "@/lib/discord";
import type { CreateNotificationInput, Notification } from "@/lib/types";

/** Creates a notification record and dispatches it to Discord in one step — the shared entry point every trigger uses. */
export async function notify(input: CreateNotificationInput): Promise<Notification> {
  const notification = await repository.createNotification(input);
  const result = await sendDiscordNotification(notification);
  if (result.ok) {
    await repository.markNotificationDispatched(notification.id);
    return { ...notification, dispatchedToDiscord: true, dispatchedAt: new Date().toISOString() };
  }
  return notification;
}
