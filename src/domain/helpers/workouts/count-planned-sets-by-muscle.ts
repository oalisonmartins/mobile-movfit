import type { WorkoutExercise } from "@/shared/types/workout"
import type { SetsByMuscle } from "@/shared/types/workout-volume"

export function countPlannedSetsByMuscle(exercises: WorkoutExercise[]) {
  const setsByMuscle: SetsByMuscle = {}

  for (const exercise of exercises) {
    if (!exercise.primaryMuscle) {
      continue
    }

    setsByMuscle[exercise.primaryMuscle] =
      (setsByMuscle[exercise.primaryMuscle] ?? 0) + exercise.targetSets
  }

  return setsByMuscle
}
