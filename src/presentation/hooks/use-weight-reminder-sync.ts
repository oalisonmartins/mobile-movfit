import { useEffect } from "react"
import { notificationController } from "@/application/controllers/notification-controller"
import { useGetUserTimezone } from "@/application/hooks/data/user/use-get-user-timezone"
import { useWeightReminder } from "@/application/stores/weight-reminder"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { toast } from "@/shared/lib/toast"
import { motion } from "@/shared/theme"

export function useWeightReminderSync() {
  const {
    state: { settings },
  } = useWeightReminder()

  const { data: timezone } = useGetUserTimezone()

  useEffect(() => {
    async function syncReminder() {
      try {
        await notificationController.syncWeightReminders({
          settings,
          timezone,
        })
      } catch {
        toast.error(PROGRESS_COPY.reminderSheet.scheduleError, {
          duration: motion.toast,
        })
      }
    }

    syncReminder()
  }, [settings, timezone])
}
