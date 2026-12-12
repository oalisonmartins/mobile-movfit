import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { EXERCISE_SEARCH_LIMIT } from "@/constants/exercises"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import { keys } from "@/infrastructure/lib/query/keys"
import { searchExercisesMock } from "@/utils/exercises/search-exercises-mock"

interface ExerciseSearchInput {
  term: string
  muscle?: EmphasizedMuscle
}

export const useExerciseSearch = ({ term, muscle }: ExerciseSearchInput) => {
  return useQuery({
    queryKey: keys.exercises.search(term, muscle),
    queryFn: () =>
      searchExercisesMock({ term, muscle, limit: EXERCISE_SEARCH_LIMIT }),
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
}
