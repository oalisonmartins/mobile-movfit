import { useMemo } from "react"
import type { Reminder } from "@/domain/types/reminder"
import { useHydrationProgress } from "@/presentation/hooks/data/hydration/use-hydration-progress"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildHydrationReminders } from "@/utils/notifications/reminders/build-hydration-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export const useHydrationReminders = ({ isEnabled, from }: RemindersInput) => {
  const progress = useHydrationProgress(toApiDate(from))

  const isReady = !isEnabled || progress.isSuccess
  const targetConsumption = progress.data?.targetConsumption
  const consumedToday = progress.data?.totalConsumed.amount

  const reminders = useMemo(() => {
    if (
      !isEnabled ||
      targetConsumption === undefined ||
      consumedToday === undefined
    ) {
      return NO_REMINDERS
    }

    return buildHydrationReminders({ targetConsumption, consumedToday, from })
  }, [isEnabled, targetConsumption, consumedToday, from])

  return { reminders, isReady }
}
