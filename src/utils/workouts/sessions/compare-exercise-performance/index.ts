import { UNIT_LABELS } from "@/constants/units"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { findBestSet } from "../find-best-set"
import { formatAmount } from "./format-amount"
import { getTrend } from "./get-trend"
import { ComparePerformanceInput, PerformanceComparison } from "./types"

export const compareExercisePerformance = ({
  currentSets,
  previousSets,
  unitSystem,
}: ComparePerformanceInput): PerformanceComparison | undefined => {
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
