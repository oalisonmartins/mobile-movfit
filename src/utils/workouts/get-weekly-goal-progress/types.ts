import { SetTypeOption } from "@/domain/types/set-type"
import { WorkoutDay } from "@/domain/types/workout"
import { WorkoutSession } from "@/domain/types/workout-session"

export type GetWeeklyGoalProgressInput = {
  sessions: WorkoutSession[]
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
  now?: Date
}
