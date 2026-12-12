import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { motion } from "@/constants/theme"
import { toast } from "@/infrastructure/lib/toast"
import { weightReminderService } from "@/infrastructure/notifications/weight-reminder-service"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { meOptions } from "@/presentation/hooks/data/user/use-me"
import { useWeightReminder } from "@/presentation/stores/weight-reminder"

export const useWeightReminderSync = () => {
  const {
    state: { settings },
  } = useWeightReminder()

  const { data: timezone } = useQuery({
    ...meOptions(),
    select: user => user.profile?.timezone,
  })

  useEffect(() => {
    const syncReminder = async () => {
      try {
        await weightReminderService.sync({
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
