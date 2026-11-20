import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { fromKilograms } from "@/utils/units/from-kilograms"

export type PerformanceTrend = "up" | "same" | "down"

export interface PerformanceComparison {
  trend: PerformanceTrend
  label: string
}

interface ComparePerformanceInput {
  currentSets: WorkoutSessionSet[]
  previousSets: WorkoutSessionSet[]
  unitSystem: UnitSystem
}

const findBestSet = (sets: WorkoutSessionSet[]) =>
  sets.reduce<WorkoutSessionSet | undefined>((bestSet, workoutSet) => {
    if (!bestSet) return workoutSet

    const weightInKg = workoutSet.weightInKg ?? 0
    const bestWeightInKg = bestSet.weightInKg ?? 0

    if (weightInKg !== bestWeightInKg)
      return weightInKg > bestWeightInKg ? workoutSet : bestSet

    return (workoutSet.reps ?? 0) > (bestSet.reps ?? 0) ? workoutSet : bestSet
  }, undefined)

const formatAmount = (value: number, unit: string) =>
  `${value > 0 ? "+" : "−"}${formatDecimal(Math.abs(value), Number.isInteger(value) ? 0 : 1)} ${unit}`

export const compareExercisePerformance = ({
  currentSets,
  previousSets,
  unitSystem,
}: ComparePerformanceInput): PerformanceComparison | undefined => {
  const currentBest = findBestSet(currentSets)
  const previousBest = findBestSet(previousSets)

  if (!currentBest || !previousBest) return undefined

  const weightDifference =
    (currentBest.weightInKg ?? 0) - (previousBest.weightInKg ?? 0)
  const repsDifference = (currentBest.reps ?? 0) - (previousBest.reps ?? 0)

  if (weightDifference !== 0) {
    return {
      trend: weightDifference > 0 ? "up" : "down",
      label: formatAmount(
        fromKilograms(weightDifference, unitSystem),
        UNIT_LABELS[unitSystem].weight,
      ),
    }
  }

  if (repsDifference !== 0) {
    return {
      trend: repsDifference > 0 ? "up" : "down",
      label: formatAmount(
        repsDifference,
        Math.abs(repsDifference) === 1 ? "rep" : "reps",
      ),
    }
  }

  return { trend: "same", label: "igual" }
}
