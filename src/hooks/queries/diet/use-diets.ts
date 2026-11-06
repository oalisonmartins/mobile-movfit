import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { SerializedDietSummary } from "@/types/diet"
import { parseDietSummary } from "@/utils/diets/parse-diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diets: SerializedDietSummary[]
}

export const useDiets = () => {
  return useQuery({
    queryKey: keys.diets.list(),
    queryFn: async () => {
      try {
        const {
          data: { diets },
        } = await protectedApi.get<ApiResponse>("/diets/me")

        return diets.map(parseDietSummary)
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
