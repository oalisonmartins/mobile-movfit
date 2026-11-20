import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { mockDelay } from "@/api/mocks"
import {
  EXERCISE_SEARCH_LIMIT,
  USE_EXERCISE_MOCKS,
} from "@/constants/exercises"
import type { EmphasizedMuscle } from "@/enums/workout"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { Exercise } from "@/types/exercise"
import { searchExercisesMock } from "@/utils/exercises/search-exercises-mock"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  exercises: Exercise[]
}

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

      try {
        const {
          data: { exercises },
        } = await protectedApi.get<ApiResponse>("/exercises", {
          params: {
            name: term || undefined,
            muscle,
            limit: EXERCISE_SEARCH_LIMIT,
            offset: 0,
          },
        })

        return exercises
      } catch (err) {
        throw toApiError(err)
      }
    },
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
}
