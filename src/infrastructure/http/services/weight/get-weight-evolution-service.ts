import type { WeightEvolution } from "@/domain/types/weight"
import type {
  GetWeightEvolutionInput,
  WeightEvolutionResponse,
} from "@/infrastructure/http/types/weight"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetWeightEvolutionService {
  async execute({
    from,
    to,
  }: GetWeightEvolutionInput = {}): Promise<WeightEvolution> {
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
  }
}
