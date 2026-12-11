import { protectedApi } from "@/lib/axios/protected-api"
import type { WeightEvolution, WeightLog } from "@/types/weight"
import { toApiError } from "@/utils/api/to-api-error"

interface RegisterWeightInput {
  weight: number
  date: string
}

interface WeightLogResponse {
  weightLog: WeightLog
}

interface WeightEvolutionResponse {
  weightEvolution: WeightEvolution
}

export const weightService = {
  register: async (input: RegisterWeightInput) => {
    try {
      const {
        data: { weightLog },
      } = await protectedApi.post<WeightLogResponse>("/weight-logs", input)

      return weightLog
    } catch (error) {
      throw toApiError(error)
    }
  },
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
