import { uuid } from "expo"
import { findCatalogExercise } from "@/application/helpers/exercises/find-catalog-exercise"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { DEFAULT_SET_TYPE_ID } from "@/domain/constants/default-set-type"
import { DEFAULT_PROGRESSION_RULE } from "@/domain/constants/progression"
import type { ExerciseDraft } from "@/shared/types/workout-draft"

export function createDraftExercise(
  name: string,
  sets = 3,
  restInSeconds = 60,
): ExerciseDraft {
  const catalogExercise = findCatalogExercise(name)

  return {
    key: uuid.v4(),
    name,
    primaryMuscle: catalogExercise?.primaryMuscle ?? null,
    isBodyweight: catalogExercise?.isBodyweight ?? false,
    setTypeIds: Array.from({ length: sets }, () => {
      return DEFAULT_SET_TYPE_ID
    }),
    rest: String(restInSeconds),
    minReps: String(DEFAULT_PROGRESSION_RULE.minReps),
    maxReps: String(DEFAULT_PROGRESSION_RULE.maxReps),
    repsInReserve: String(DEFAULT_PROGRESSION_RULE.targetRepsInReserve),
    weightIncrement: formatDecimal(
      DEFAULT_PROGRESSION_RULE.weightIncrementInKg,
    ),
  }
}
