import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { DietSummary } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diets: DietSummary[]
}

export const useDiets = () => {
  return useQuery({
    queryKey: keys.diets.list(),
    queryFn: async () => {
      try {
        const {
          data: { diets },
        } = await protectedApi.get<ApiResponse>("/diets/me")

        return diets
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
