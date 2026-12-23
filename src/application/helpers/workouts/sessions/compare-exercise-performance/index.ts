import { findBestSet } from "@/domain/helpers/workouts/sessions/find-best-set"
import { UNIT_LABELS } from "@/shared/constants/units"
import { fromKilograms } from "@/shared/helpers/units/from-kilograms"
import { formatAmount } from "./format-amount"
import { getTrend } from "./get-trend"
import { ComparePerformanceInput, PerformanceComparison } from "./types"

export function compareExercisePerformance({
  currentSets,
  previousSets,
  unitSystem,
}: ComparePerformanceInput): PerformanceComparison | undefined {
  const currentBestSet = findBestSet(currentSets)
  const previousBestSet = findBestSet(previousSets)

  if (!currentBestSet || !previousBestSet) {
    return undefined
  }

  const weightDifference =
    (currentBestSet.weightInKg ?? 0) - (previousBestSet.weightInKg ?? 0)
  const repsDifference =
    (currentBestSet.reps ?? 0) - (previousBestSet.reps ?? 0)

  if (weightDifference !== 0) {
    return {
      trend: getTrend(weightDifference),
      label: formatAmount(
        fromKilograms(weightDifference, unitSystem),
        UNIT_LABELS[unitSystem].weight,
      ),
    }
  }

  if (repsDifference !== 0) {
    // biome-ignore format: ternário legível
    const repsUnit = Math.abs(repsDifference) === 1
      ? "rep"
      : "reps"

    return {
      trend: getTrend(repsDifference),
      label: formatAmount(repsDifference, repsUnit),
    }
  }

  return {
    trend: "same",
    label: "igual",
  }
}
