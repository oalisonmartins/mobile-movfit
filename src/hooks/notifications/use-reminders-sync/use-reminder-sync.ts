import { useEffect } from "react"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import { toast } from "@/lib/toast"
import { reminderService } from "@/services/reminder-service"
import type { Reminder, ReminderKind } from "@/types/reminder"

interface UseReminderSyncInput {
  kind: ReminderKind
  reminders: Reminder[]
  isReady: boolean
}

export const useReminderSync = ({
  kind,
  reminders,
  isReady,
}: UseReminderSyncInput) => {
  useEffect(() => {
    if (!isReady) {
      return
    }

    const syncReminders = async () => {
      try {
        await reminderService.sync({ kind, reminders })
      } catch {
        toast.error(REMINDERS_COPY.scheduleError)
      }
    }

    syncReminders()
  }, [isReady, kind, reminders])
}
