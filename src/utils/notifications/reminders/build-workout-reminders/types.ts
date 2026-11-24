import { WorkoutDay } from "@/types/workout"

export type BuildWorkoutRemindersInput = {
  workoutDays: WorkoutDay[]
  hasWorkedOutToday: boolean
  from: Date
}
