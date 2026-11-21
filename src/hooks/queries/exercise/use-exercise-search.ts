import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { mockDelay } from "@/api/mocks"
import {
  EXERCISE_SEARCH_LIMIT,
  USE_EXERCISE_MOCKS,
} from "@/constants/exercises"
import type { EmphasizedMuscle } from "@/enums/workout"
import { keys } from "@/lib/query/keys"
import { exerciseService } from "@/services/exercise-service"
import { searchExercisesMock } from "@/utils/exercises/search-exercises-mock"

interface ExerciseSearchInput {
  term: string
  muscle?: EmphasizedMuscle
}

export const useExerciseSearch = ({ term, muscle }: ExerciseSearchInput) => {
  return useQuery({
    queryKey: keys.exercises.search(term, muscle),
    queryFn: async () => {
      if (USE_EXERCISE_MOCKS) {
        return mockDelay(
          searchExercisesMock({ term, muscle, limit: EXERCISE_SEARCH_LIMIT }),
          250,
        )
      }

      return exerciseService.search({ term, muscle })
    },
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
}
