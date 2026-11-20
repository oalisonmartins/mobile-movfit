import { createContext, Dispatch, SetStateAction, use } from "react"
import { ReminderConfig } from "@/stores/weight-reminder"

interface WeightReminderSheetContextData {
  remindersConfig: ReminderConfig
  setRemindersConfig: Dispatch<SetStateAction<ReminderConfig>>
  remindersTime: string
  setRemindersTime: Dispatch<SetStateAction<string>>
  timeError?: string
  toggleReminderPermission: (isAllowed: boolean) => void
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
