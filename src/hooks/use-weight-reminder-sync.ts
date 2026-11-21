import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { motion } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { meOptions } from "@/hooks/queries/user/use-me"
import { toast } from "@/lib/toast"
import { weightReminderService } from "@/services/weight-reminder-service"
import {
  useWeightReminder,
  useWeightReminderHydrated,
} from "@/stores/weight-reminder"

export const useWeightReminderSync = () => {
  const settings = useWeightReminder(state => state.settings)
  const isHydrated = useWeightReminderHydrated()
  const { data: timezone } = useQuery({
    ...meOptions(),
    select: user => user.profile?.timezone,
  })

  useEffect(() => {
    if (!isHydrated) return

    const sync = async () => {
      try {
        await weightReminderService.sync({ settings, timezone })
      } catch {
        toast.error(PROGRESS_COPY.reminderSheet.scheduleError, {
          duration: motion.toast,
        })
      }
    }

    sync()
  }, [isHydrated, settings, timezone])
}
