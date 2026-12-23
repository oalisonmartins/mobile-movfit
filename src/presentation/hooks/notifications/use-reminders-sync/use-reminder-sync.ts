import { useEffect } from "react"
import type { Reminder, ReminderKind } from "@/application/contracts/reminder"
import { notificationController } from "@/application/controllers/notification-controller"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { toast } from "@/shared/lib/toast"

interface UseReminderSyncInput {
  kind: ReminderKind
  reminders: Reminder[]
  isReady: boolean
}

export function useReminderSync({
  kind,
  reminders,
  isReady,
}: UseReminderSyncInput) {
  useEffect(() => {
    if (!isReady) {
      return
    }

    async function syncReminders() {
      try {
        await notificationController.syncReminders({ kind, reminders })
      } catch {
        toast.error(REMINDERS_COPY.scheduleError)
      }
    }

    syncReminders()
  }, [isReady, kind, reminders])
}
