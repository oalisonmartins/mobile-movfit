import { DayDraft } from "@/shared/contracts/workout"

export type ValidateWorkoutPlanDraftInput = {
  name: string
  days: DayDraft[]
  maxDays: number
  maxMinutes: number
}
