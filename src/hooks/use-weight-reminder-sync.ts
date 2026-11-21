import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { toast } from "sonner-native"
import { meOptions } from "@/hooks/queries/user/use-me"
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
        toast.error("Não foi possível agendar o lembrete de pesagem")
      }
    }

    sync()
  }, [isHydrated, settings, timezone])
}
