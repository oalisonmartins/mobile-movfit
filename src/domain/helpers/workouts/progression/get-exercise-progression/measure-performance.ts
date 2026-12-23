import { ProgressionRule } from "@/shared/types/progression"
import { WorkoutSessionSet } from "@/shared/types/workout-session"
import { getTopWeight } from "./get-top-weight"
import { Performance } from "./types"

export function measurePerformance(
  sets: WorkoutSessionSet[],
  rule: ProgressionRule,
): Performance {
  const topWeightInKg = getTopWeight(sets)
  const reps = sets
    .filter(workoutSet => {
      return (workoutSet.weightInKg ?? 0) === topWeightInKg
    })
    .map(workoutSet => {
      return workoutSet.reps ?? 0
    })
  const lowestReps = Math.min(...reps)

  return {
    topWeightInKg,
    lowestReps,
    hasHitTop: reps.every(repetitions => {
      return repetitions >= rule.maxReps
    }),
    hasMissedBottom: lowestReps < rule.minReps,
  }
}
