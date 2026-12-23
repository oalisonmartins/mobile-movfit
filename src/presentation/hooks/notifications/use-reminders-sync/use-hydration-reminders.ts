import { useMemo } from "react"
import type { Reminder } from "@/application/contracts/reminder"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { useGetHydrationProgress } from "@/application/hooks/data/hydration/use-get-hydration-progress"
import { buildHydrationReminders } from "@/presentation/helpers/notifications/reminders/build-hydration-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export function useHydrationReminders({ isEnabled, from }: RemindersInput) {
  const progress = useGetHydrationProgress(toApiDate(from))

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
