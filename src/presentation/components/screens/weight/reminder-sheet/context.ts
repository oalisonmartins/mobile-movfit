import { createContext, use } from "react"
import type { WeekDay } from "@/domain/enums/workout"

interface WeightReminderSheetContextData {
  isEnabled: boolean
  setIsEnabled: (isEnabled: boolean) => void
  weekDay: WeekDay
  setWeekDay: (weekDay: WeekDay) => void
  nextDates: string[]
  submit: () => Promise<void>
}

export const WeightReminderSheetContext =
  createContext<WeightReminderSheetContextData | null>(null)

export const useWeightReminderSheet = () => {
  const context = use(WeightReminderSheetContext)

  if (!context) {
    throw new Error(
      "Os componentes do WeightReminderSheet devem ser usados dentro de <WeightReminderSheet.Root>.",
    )
  }

  return context
}
