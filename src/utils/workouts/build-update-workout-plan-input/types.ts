import { WorkoutDay } from "@/types/workout"
import { DayDraft } from "@/types/workout-draft"
import { WorkoutPlanInput } from "@/types/workout-plan-input"

export type BuildUpdateWorkoutPlanInput = {
  planWorkoutDays: WorkoutDay[]
  input: WorkoutPlanInput
  days: DayDraft[]
}
