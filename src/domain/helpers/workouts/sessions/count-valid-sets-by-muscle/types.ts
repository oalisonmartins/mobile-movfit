import { SetTypeOption } from "@/shared/types/set-type"
import { WorkoutDay } from "@/shared/types/workout"
import { WorkoutSession } from "@/shared/types/workout-session"

export type CountValidSetsByMuscleInput = {
  session: WorkoutSession
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
}
