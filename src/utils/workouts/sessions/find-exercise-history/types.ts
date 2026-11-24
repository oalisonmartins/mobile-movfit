import { WorkoutSession, WorkoutSessionExercise } from "@/types/workout-session"

export type FindExerciseHistoryInput = {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
  limit: number
}
