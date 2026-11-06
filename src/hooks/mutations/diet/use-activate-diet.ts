import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { toApiError } from "@/utils/to-api-error"

export const useActivateDiet = () => {
  return useMutation({
    mutationFn: async (dietId: string) => {
      try {
        await protectedApi.patch<void>(`/diets/me/${dietId}/activate`)
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
