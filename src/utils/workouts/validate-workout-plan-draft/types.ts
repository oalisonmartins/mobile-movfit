import { DayDraft } from "@/domain/types/workout-draft"

export type ValidateWorkoutPlanDraftInput = {
  name: string
  days: DayDraft[]
  maxDays: number
  maxMinutes: number
}
