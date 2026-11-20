import { exercisesMock } from "@/api/mocks/exercises"
import type { EmphasizedMuscle } from "@/enums/workout"
import { normalizeText } from "../normalize-text"

interface SearchExercisesMockInput {
  term: string
  muscle?: EmphasizedMuscle
  limit: number
}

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
