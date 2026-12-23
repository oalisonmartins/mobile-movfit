import { WorkoutDay } from "@/shared/types/workout"
import { DayDraft } from "@/shared/types/workout-draft"
import { WorkoutPlanInput } from "@/shared/types/workout-plan-input"

export type BuildUpdateWorkoutPlanInput = {
  planWorkoutDays: WorkoutDay[]
  input: WorkoutPlanInput
  days: DayDraft[]
}
