import { WorkoutSessionExercise } from "@/shared/types/workout-session"

export function toHistoryKey(exercises: WorkoutSessionExercise[]) {
  return exercises
    .map(exercise => {
      return exercise.sets
        .map(set => {
          return `${set.weightInKg}x${set.reps}`
        })
        .join(",")
    })
    .join("|")
}
