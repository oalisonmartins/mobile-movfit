import { WorkoutDay } from "@/domain/types/workout"
import { DayDraft } from "@/domain/types/workout-draft"
import { WorkoutPlanInput } from "@/domain/types/workout-plan-input"

export type BuildUpdateWorkoutPlanInput = {
  planWorkoutDays: WorkoutDay[]
  input: WorkoutPlanInput
  days: DayDraft[]
}
