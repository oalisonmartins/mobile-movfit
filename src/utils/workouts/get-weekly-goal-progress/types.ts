import { SetTypeOption } from "@/types/set-type"
import { WorkoutDay } from "@/types/workout"
import { WorkoutSession } from "@/types/workout-session"

export type GetWeeklyGoalProgressInput = {
  sessions: WorkoutSession[]
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
  now?: Date
}
