import { useMemo } from "react"
import type { Reminder } from "@/application/contracts/reminder"
import { buildWeeklySummaryReminders } from "@/presentation/helpers/notifications/reminders/build-weekly-summary-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export function useWeeklySummaryReminders({ isEnabled, from }: RemindersInput) {
  const reminders = useMemo(() => {
    return isEnabled ? buildWeeklySummaryReminders(from) : NO_REMINDERS
  }, [isEnabled, from])

  return { reminders, isReady: true }
}
