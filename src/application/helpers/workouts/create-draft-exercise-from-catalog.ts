import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { DEFAULT_WEIGHT_INCREMENT } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"
import type { Exercise } from "@/shared/types/exercise"
import type { ExerciseDraft, RepsRange } from "@/shared/types/workout-draft"
import { createDraftExercise } from "./create-draft-exercise"

export function createDraftExerciseFromCatalog(
  exercise: Exercise,
  repsRange: RepsRange,
  unitSystem: UnitSystem,
): ExerciseDraft {
  return {
    ...createDraftExercise(exercise.name),
    exerciseId: exercise.id,
    primaryMuscle: exercise.primaryMuscle,
    isBodyweight: exercise.isBodyweight,
    minReps: String(repsRange.minReps),
    maxReps: String(repsRange.maxReps),
    weightIncrement: formatDecimal(DEFAULT_WEIGHT_INCREMENT[unitSystem]),
  }
}
