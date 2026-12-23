import { EXERCISE_SEARCH_LIMIT } from "@/application/adapters/workout"
import { exerciseCatalog } from "@/application/constants/exercise-catalog"
import type { EmphasizedMuscle } from "@/shared/enums/workout"
import { normalizeText } from "@/shared/helpers/normalize-text"
export interface SearchExercisesInput {
  term: string
  muscle?: EmphasizedMuscle
}

export class SearchExercisesUseCase {
  execute({ term, muscle }: SearchExercisesInput) {
    const normalizedTerm = normalizeText(term)

    return exerciseCatalog
      .filter(exercise => {
        return !muscle || exercise.primaryMuscle === muscle
      })
      .filter(exercise => {
        return normalizeText(exercise.name).includes(normalizedTerm)
      })
      .slice(0, EXERCISE_SEARCH_LIMIT)
  }
}
