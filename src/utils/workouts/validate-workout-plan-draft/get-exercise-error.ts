import { MIN_EXERCISE_NAME_LENGTH } from "@/constants/workout/plan/validation"
import { ExerciseDraft } from "@/domain/types/workout-draft"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { countWorkingSets } from "../count-working-sets"

export const getExerciseError = (exercise: ExerciseDraft) => {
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
