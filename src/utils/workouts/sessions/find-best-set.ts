import type { WorkoutSessionSet } from "@/types/workout-session"

export const findBestSet = (sets: WorkoutSessionSet[]) =>
  sets.reduce<WorkoutSessionSet | undefined>((bestSet, workoutSet) => {
    if (!bestSet) return workoutSet

    const weightInKg = workoutSet.weightInKg ?? 0
    const bestWeightInKg = bestSet.weightInKg ?? 0

    if (weightInKg !== bestWeightInKg) {
      return weightInKg > bestWeightInKg ? workoutSet : bestSet
    }

    return (workoutSet.reps ?? 0) > (bestSet.reps ?? 0) ? workoutSet : bestSet
  }, undefined)
