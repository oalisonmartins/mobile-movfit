import { DEFAULT_WEIGHT_INCREMENT } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import type { Exercise } from "@/domain/types/exercise"
import type { ExerciseDraft, RepsRange } from "@/domain/types/workout-draft"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { createExerciseDraft } from "./create-exercise-draft"

export const createExerciseDraftFromCatalog = (
  exercise: Exercise,
  repsRange: RepsRange,
  unitSystem: UnitSystem,
): ExerciseDraft => {
  return {
    ...createExerciseDraft(exercise.name),
    exerciseId: exercise.id,
    primaryMuscle: exercise.primaryMuscle,
    isBodyweight: exercise.isBodyweight,
    minReps: String(repsRange.minReps),
    maxReps: String(repsRange.maxReps),
    weightIncrement: formatDecimal(DEFAULT_WEIGHT_INCREMENT[unitSystem]),
  }
}
