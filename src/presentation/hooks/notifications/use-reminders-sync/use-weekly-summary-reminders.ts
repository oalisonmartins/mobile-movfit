import { useMemo } from "react"
import type { Reminder } from "@/domain/types/reminder"
import { buildWeeklySummaryReminders } from "@/utils/notifications/reminders/build-weekly-summary-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export const useWeeklySummaryReminders = ({
  isEnabled,
  from,
}: RemindersInput) => {
  const reminders = useMemo(
    () => (isEnabled ? buildWeeklySummaryReminders(from) : NO_REMINDERS),
    [isEnabled, from],
  )

  return { reminders, isReady: true }
}
