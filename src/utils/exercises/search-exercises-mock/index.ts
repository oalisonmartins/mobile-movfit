import { exercisesMock } from "@/infrastructure/http/api/mocks/exercises"
import { normalizeText } from "../../normalize-text"
import { SearchExercisesMockInput } from "./types"

export const searchExercisesMock = ({
  term,
  muscle,
  limit,
}: SearchExercisesMockInput) => {
  const normalizedTerm = normalizeText(term)

  return exercisesMock
    .filter(exercise => !muscle || exercise.primaryMuscle === muscle)
    .filter(exercise => normalizeText(exercise.name).includes(normalizedTerm))
    .slice(0, limit)
}
