import { WorkoutSessionExercise } from "@/domain/types/workout-session"

export type ExerciseReference = Pick<
  WorkoutSessionExercise,
  "workoutExerciseId" | "name"
>
