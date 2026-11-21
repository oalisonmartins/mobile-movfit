import { EXERCISE_SEARCH_LIMIT } from "@/constants/exercises"
import type { EmphasizedMuscle } from "@/enums/workout"
import { protectedApi } from "@/lib/axios/protected-api"
import type { Exercise } from "@/types/exercise"
import { toApiError } from "@/utils/to-api-error"

interface ExercisesResponse {
  exercises: Exercise[]
}

interface SearchExercisesInput {
  term: string
  muscle?: EmphasizedMuscle
}

export const exerciseService = {
  search: async ({ term, muscle }: SearchExercisesInput) => {
    try {
      const {
        data: { exercises },
      } = await protectedApi.get<ExercisesResponse>("/exercises", {
        params: {
          name: term || undefined,
          muscle,
          limit: EXERCISE_SEARCH_LIMIT,
          offset: 0,
        },
      })

      return exercises
    } catch (error) {
      throw toApiError(error)
    }
  },
}
