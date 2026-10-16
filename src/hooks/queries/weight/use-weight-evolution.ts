import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { WeightEvolution } from "@/types/weight"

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
        } = await protectedApi.get<ApiResponse>("/me/weight-logs/evolution", {
          params: { from, to },
        })

        return weightEvolution
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
