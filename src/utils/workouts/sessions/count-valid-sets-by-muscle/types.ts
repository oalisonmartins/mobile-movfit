import { SetTypeOption } from "@/domain/types/set-type"
import { WorkoutDay } from "@/domain/types/workout"
import { WorkoutSession } from "@/domain/types/workout-session"

export type CountValidSetsByMuscleInput = {
  session: WorkoutSession
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
}
