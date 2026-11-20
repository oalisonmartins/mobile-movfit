import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { toast } from "sonner-native"
import { meOptions } from "@/hooks/queries/user/use-me"
import {
  useWeightReminder,
  useWeightReminderHydrated,
} from "@/stores/weight-reminder"
import { syncWeightReminders } from "@/utils/notifications/sync-weight-reminders"

export const useWeightReminderSync = () => {
  const config = useWeightReminder(state => state.config)
  const isHydrated = useWeightReminderHydrated()
  const { data: timezone } = useQuery({
    ...meOptions(),
    select: user => user.profile?.timezone,
  })

  useEffect(() => {
    if (!isHydrated) return

    const sync = async () => {
      try {
        await syncWeightReminders({ config, timezone })
      } catch {
        toast.error("Não foi possível agendar o lembrete de pesagem")
      }
    }

    sync()
  }, [isHydrated, config, timezone])
}
