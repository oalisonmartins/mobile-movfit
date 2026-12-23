import { createContext } from "react"
import type { WeekDay } from "@/shared/enums/week-day"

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
