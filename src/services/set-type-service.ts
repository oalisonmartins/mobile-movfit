import { protectedApi } from "@/lib/axios/protected-api"
import type { WorkoutSetType } from "@/types/set-type"
import { toApiError } from "@/utils/api/to-api-error"

interface WorkoutSetTypesResponse {
  workoutSetTypes: WorkoutSetType[]
}

interface WorkoutSetTypeResponse {
  workoutSetType: WorkoutSetType
}

interface CreateWorkoutSetTypeInput {
  name: string
}

export const setTypeService = {
  getAll: async () => {
    try {
      const {
        data: { workoutSetTypes },
      } = await protectedApi.get<WorkoutSetTypesResponse>("/workouts/set-types")

      return workoutSetTypes
    } catch (error) {
      throw toApiError(error)
    }
  },
  create: async (input: CreateWorkoutSetTypeInput) => {
    try {
      const {
        data: { workoutSetType },
      } = await protectedApi.post<WorkoutSetTypeResponse>(
        "/workouts/set-types",
        input,
      )

      return workoutSetType
    } catch (error) {
      throw toApiError(error)
    }
  },
  remove: async (workoutSetTypeId: string) => {
    try {
      await protectedApi.delete<void>(`/workouts/set-types/${workoutSetTypeId}`)

      return workoutSetTypeId
    } catch (error) {
      throw toApiError(error)
    }
  },
}
