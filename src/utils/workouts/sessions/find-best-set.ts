import type { WorkoutSessionSet } from "@/domain/types/workout-session"

export const findBestSet = (sets: WorkoutSessionSet[]) => {
  return sets.reduce<WorkoutSessionSet | undefined>((bestSet, workoutSet) => {
    if (!bestSet) {
      return workoutSet
    }

    const weightInKg = workoutSet.weightInKg ?? 0
    const bestWeightInKg = bestSet.weightInKg ?? 0

    if (weightInKg > bestWeightInKg) {
      return workoutSet
    }

    if (weightInKg < bestWeightInKg) {
      return bestSet
    }

    if ((workoutSet.reps ?? 0) > (bestSet.reps ?? 0)) {
      return workoutSet
    }

    return bestSet
  }, undefined)
}
