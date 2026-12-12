import { DEFAULT_PROGRESSION_RULE } from "@/constants/progression"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { ExerciseDraft } from "@/domain/types/workout-draft"
import { createLocalId } from "@/utils/create-local-id"
import { findCatalogExercise } from "@/utils/exercises/find-catalog-exercise"
import { formatDecimal } from "@/utils/numbers/format-decimal"

export const createExerciseDraft = (
  name: string,
  sets = 3,
  restInSeconds = 60,
): ExerciseDraft => {
  const catalogExercise = findCatalogExercise(name)

  return {
    key: createLocalId("exercise"),
    name,
    primaryMuscle: catalogExercise?.primaryMuscle ?? null,
    isBodyweight: catalogExercise?.isBodyweight ?? false,
    setTypeIds: Array.from({ length: sets }, () => DEFAULT_SET_TYPE_ID),
    rest: String(restInSeconds),
    minReps: String(DEFAULT_PROGRESSION_RULE.minReps),
    maxReps: String(DEFAULT_PROGRESSION_RULE.maxReps),
    repsInReserve: String(DEFAULT_PROGRESSION_RULE.targetRepsInReserve),
    weightIncrement: formatDecimal(
      DEFAULT_PROGRESSION_RULE.weightIncrementInKg,
    ),
  }
}
