import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { WeightEvolution } from "@/types/weight"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  weightEvolution: WeightEvolution
}

export const useWeightEvolution = (from?: string, to?: string) => {
  return useQuery({
    queryKey: keys.weights.evolution(from, to),
    queryFn: async () => {
      try {
        const {
          data: { weightEvolution },
        } = await protectedApi.get<ApiResponse>("/weight-logs/me/evolution", {
          params: { from, to },
        })

        return weightEvolution
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
