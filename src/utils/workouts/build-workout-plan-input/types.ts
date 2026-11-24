import { WorkoutPlanMode } from "@/enums/workout"
import { WorkoutSetType } from "@/types/set-type"
import { DayDraft } from "@/types/workout-draft"

export type BuildWorkoutPlanInput = {
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  workoutSetTypes: WorkoutSetType[]
}
