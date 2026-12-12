import { WorkoutSessionSet } from "@/domain/types/workout-session"

export const isBetterSet = (
  currentSet: WorkoutSessionSet,
  previousSet: WorkoutSessionSet,
) => {
  const currentWeightInKg = currentSet.weightInKg ?? 0
  const previousWeightInKg = previousSet.weightInKg ?? 0

  if (currentWeightInKg > previousWeightInKg) {
    return true
  }

  if (currentWeightInKg < previousWeightInKg) {
    return false
  }

  if ((currentSet.reps ?? 0) > (previousSet.reps ?? 0)) {
    return true
  }

  return false
}
