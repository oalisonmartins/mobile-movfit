import { useSession } from "@/application/stores/session"
import { hasNotificationPermission } from "@/infrastructure/helpers/notifications/has-notification-permission"

// A sync queued while the session ends must not bring back reminders the logout just cancelled.
export async function canScheduleReminders() {
  return (
    useSession.getState().state.tokens !== null &&
    (await hasNotificationPermission())
  )
}
