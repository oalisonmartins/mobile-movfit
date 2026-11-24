import type { WorkoutExercise } from "@/types/workout"
import type { SetsByMuscle } from "@/types/workout-volume"

export const countPlannedSetsByMuscle = (exercises: WorkoutExercise[]) => {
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
