import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { Diet } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diet: Diet
}

export const useDiet = (dietId: string) => {
  return useQuery({
    queryKey: keys.diets.detail(dietId),
    enabled: dietId.length > 0,
    queryFn: async () => {
      try {
        const {
          data: { diet },
        } = await protectedApi.get<ApiResponse>(`/diets/me/${dietId}`)

        return diet
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
