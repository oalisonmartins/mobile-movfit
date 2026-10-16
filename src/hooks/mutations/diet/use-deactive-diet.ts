import { useMutation } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"

interface ApiResponse {
  dietId: string
}

export const useDeactivateDiet = () => {
  return useMutation({
    mutationFn: async () => {
      try {
        const { data } = await protectedApi.patch<ApiResponse>("/diets/me")

        return data
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
