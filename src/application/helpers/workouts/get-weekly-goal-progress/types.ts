import { SetTypeOption } from "@/shared/types/set-type"
import { WorkoutDay } from "@/shared/types/workout"
import { WorkoutSession } from "@/shared/types/workout-session"

export type GetWeeklyGoalProgressInput = {
  sessions: WorkoutSession[]
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
  now?: Date
}
