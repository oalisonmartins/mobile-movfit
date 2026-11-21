import { protectedApi } from "@/lib/axios/protected-api"
import type { WeightEvolution } from "@/types/weight"
import { toApiError } from "@/utils/to-api-error"

interface WeightEvolutionResponse {
  weightEvolution: WeightEvolution
}

export const weightService = {
  getEvolution: async (from?: string, to?: string) => {
    try {
      const {
        data: { weightEvolution },
      } = await protectedApi.get<WeightEvolutionResponse>(
        "/weight-logs/me/evolution",
        { params: { from, to } },
      )

      return weightEvolution
    } catch (error) {
      throw toApiError(error)
    }
  },
}
