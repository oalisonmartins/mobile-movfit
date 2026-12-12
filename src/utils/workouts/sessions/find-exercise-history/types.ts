import {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/domain/types/workout-session"

export type FindExerciseHistoryInput = {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
  limit: number
}
