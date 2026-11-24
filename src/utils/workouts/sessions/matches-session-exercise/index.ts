import { ExerciseReference } from "./types"

export const matchesSessionExercise = (
  sessionExercise: ExerciseReference,
  exercise: ExerciseReference,
) => {
  if (
    sessionExercise.workoutExerciseId === exercise.workoutExerciseId ||
    sessionExercise.name.trim().toLowerCase() ===
      exercise.name.trim().toLowerCase()
  ) {
    return true
  }

  return false
}
