import { useMutation } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/weight"
import { WeightLog } from "@/types/weight"

interface Input {
  weightInKg: number
  date: string
}

interface ApiResponse {
  weightLog: WeightLog
}

export const useRegisterWeight = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const {
          data: { weightLog },
        } = await protectedApi.post<ApiResponse>("/weight-log", input)

        return weightLog
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
