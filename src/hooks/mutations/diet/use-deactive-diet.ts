import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { toApiError } from "@/utils/to-api-error"

export const useDeactivateDiet = () => {
  return useMutation({
    mutationFn: async () => {
      try {
        await protectedApi.patch<void>("/diets/me/active")
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
