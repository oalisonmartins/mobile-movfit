import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import { toast } from "@/lib/toast"
import { usePreferences } from "@/stores/preferences"
import type { ReminderKind } from "@/types/reminder"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"

export const useReminderToggle = () => {
  const {
    state: { notifications },
    actions: { setNotifications },
  } = usePreferences()

  const toggleReminder = async (kind: ReminderKind, isEnabled: boolean) => {
    if (isEnabled && !(await requestNotificationPermission())) {
      toast.error(REMINDERS_COPY.permissionDenied)
      return
    }

    setNotifications({ ...notifications, [kind]: isEnabled })
  }

  return { notifications, toggleReminder }
}
