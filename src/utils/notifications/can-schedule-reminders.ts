import { useSession } from "@/presentation/stores/session"
import { hasNotificationPermission } from "./has-notification-permission"

// A sync queued while the session ends must not bring back reminders the logout just cancelled.
export const canScheduleReminders = async () =>
  useSession.getState().state.tokens !== null &&
  (await hasNotificationPermission())
