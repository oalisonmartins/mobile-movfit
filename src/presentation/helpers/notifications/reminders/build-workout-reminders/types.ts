import { WorkoutDay } from "@/shared/contracts/workout"

export type BuildWorkoutRemindersInput = {
  workoutDays: WorkoutDay[]
  hasWorkedOutToday: boolean
  from: Date
}
