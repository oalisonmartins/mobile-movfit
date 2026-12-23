import { use } from "react"
import { WeightReminderSheetContext } from "@/presentation/components/screens/weight/reminder-sheet/context"

export function useWeightReminderSheet() {
  const context = use(WeightReminderSheetContext)

  if (!context) {
    throw new Error(
      "Os componentes do WeightReminderSheet devem ser usados dentro de <WeightReminderSheet.Root>.",
    )
  }

  return context
}
