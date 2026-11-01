import { useMutation } from "@tanstack/react-query"
import { WeekDay } from "@/enums/workout"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import { WorkoutPlan } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  name: string
  workoutDays: {
    name: string
    isRest: boolean
    estimatedDurationInSeconds: number
    weekDay: WeekDay
    exercises: {
      exerciseId?: string
      name: string
      order: number
      targetSets: number
      minReps: number
      maxReps: number
      restTimeInSeconds: number
    }[]
  }[]
}

interface ApiResponse {
  workoutPlan: WorkoutPlan
}

export const useCreateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const {
          data: { workoutPlan },
        } = await protectedApi.post<ApiResponse>("/workouts/plans", input)

        return workoutPlan
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
