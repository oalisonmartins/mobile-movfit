import {
  WorkoutSession,
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/types/workout-session"

export type FindRecentExercisePerformancesInput = {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  limit: number
}

export type ExercisePerformance = {
  performedAt: string
  sets: WorkoutSessionSet[]
}
