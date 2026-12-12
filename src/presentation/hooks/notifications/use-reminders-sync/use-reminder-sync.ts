import { useEffect } from "react"
import type { Reminder, ReminderKind } from "@/domain/types/reminder"
import { toast } from "@/infrastructure/lib/toast"
import { reminderService } from "@/infrastructure/notifications/reminder-service"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"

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
