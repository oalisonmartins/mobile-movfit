import { ProgressionRule } from "@/domain/types/progression"
import { WorkoutSessionSet } from "@/domain/types/workout-session"
import { getTopWeight } from "./get-top-weight"
import { Performance } from "./types"

export const measurePerformance = (
  sets: WorkoutSessionSet[],
  rule: ProgressionRule,
): Performance => {
  const topWeightInKg = getTopWeight(sets)
  const reps = sets
    .filter(workoutSet => (workoutSet.weightInKg ?? 0) === topWeightInKg)
    .map(workoutSet => workoutSet.reps ?? 0)
  const lowestReps = Math.min(...reps)

  return {
    topWeightInKg,
    lowestReps,
    hasHitTop: reps.every(repetitions => repetitions >= rule.maxReps),
    hasMissedBottom: lowestReps < rule.minReps,
  }
}
