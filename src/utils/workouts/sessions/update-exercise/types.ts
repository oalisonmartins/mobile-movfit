import {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/domain/types/workout-session"

export type UpdateExerciseInput = {
  session: WorkoutSession
  exerciseIndex: number
  update: (exercise: WorkoutSessionExercise) => WorkoutSessionExercise
}
