import { WorkoutDay } from "@/domain/types/workout"

export type BuildWorkoutRemindersInput = {
  workoutDays: WorkoutDay[]
  hasWorkedOutToday: boolean
  from: Date
}
