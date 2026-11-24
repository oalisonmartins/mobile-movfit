import { SetTypeOption } from "@/types/set-type"
import { WorkoutDay } from "@/types/workout"
import { WorkoutSession } from "@/types/workout-session"

export type CountValidSetsByMuscleInput = {
  session: WorkoutSession
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
}
