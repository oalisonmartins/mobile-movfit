import {
  countWorkingSets,
  MIN_EXERCISE_NAME_LENGTH,
} from "@/application/adapters/workout"
import { ExerciseDraft } from "@/shared/contracts/workout"
import { parseInteger } from "@/shared/helpers/numbers/parse-integer"

export function getExerciseError(exercise: ExerciseDraft) {
  if (
    exercise.name.trim().length < MIN_EXERCISE_NAME_LENGTH ||
    countWorkingSets(exercise.setTypeIds) < 1
  ) {
    return "inclua ao menos 1 série válida"
  }

  if (parseInteger(exercise.minReps) > parseInteger(exercise.maxReps)) {
    return "o mínimo de repetições passa do máximo"
  }

  return undefined
}
