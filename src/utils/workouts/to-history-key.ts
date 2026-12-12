import { WorkoutSessionExercise } from "@/domain/types/workout-session"

export const toHistoryKey = (exercises: WorkoutSessionExercise[]) => {
  return exercises
    .map(exercise =>
      exercise.sets.map(set => `${set.weightInKg}x${set.reps}`).join(","),
    )
    .join("|")
}
