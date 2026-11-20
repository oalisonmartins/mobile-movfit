import type { WorkoutSessionExercise } from "@/types/workout-session"

type ExerciseReference = Pick<
  WorkoutSessionExercise,
  "workoutExerciseId" | "name"
>

export const matchesSessionExercise = (
  sessionExercise: ExerciseReference,
  exercise: ExerciseReference,
) =>
  sessionExercise.workoutExerciseId === exercise.workoutExerciseId ||
  sessionExercise.name.trim().toLowerCase() ===
    exercise.name.trim().toLowerCase()
