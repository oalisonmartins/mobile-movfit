import { WorkoutPlanMode } from "@/shared/enums/workout"
import { WorkoutSetType } from "@/shared/types/set-type"
import { DayDraft } from "@/shared/types/workout-draft"

export type BuildWorkoutPlanInput = {
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  workoutSetTypes: WorkoutSetType[]
}
