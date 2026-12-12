import { WorkoutPlanMode } from "@/domain/enums/workout"
import { WorkoutSetType } from "@/domain/types/set-type"
import { DayDraft } from "@/domain/types/workout-draft"

export type BuildWorkoutPlanInput = {
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  workoutSetTypes: WorkoutSetType[]
}
