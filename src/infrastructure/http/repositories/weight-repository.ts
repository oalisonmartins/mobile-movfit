import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  WeightEvolutionResponse,
  WeightLogResponse,
} from "@/infrastructure/http/types/weight"
import type {
  GetWeightEvolutionInput,
  RegisterWeightInput,
} from "@/shared/contracts/inputs/weight"
import type { WeightEvolution, WeightLog } from "@/shared/contracts/progress"
import type { WeightRepository } from "@/shared/contracts/repositories/weight-repository"

export class HttpWeightRepository implements WeightRepository {
  constructor(private readonly api: AxiosInstance) {}

  async getWeightEvolution({
    from,
    to,
  }: GetWeightEvolutionInput = {}): Promise<WeightEvolution> {
    try {
      const {
        data: { weightEvolution },
      } = await this.api.get<WeightEvolutionResponse>(
        "/weight-logs/me/evolution",
        { params: { from, to } },
      )

      return weightEvolution
    } catch (error) {
      throw toApiError(error)
    }
  }

  async registerWeight(input: RegisterWeightInput): Promise<WeightLog> {
    try {
      const {
        data: { weightLog },
      } = await this.api.post<WeightLogResponse>("/weight-logs", input)

      return weightLog
    } catch (error) {
      throw toApiError(error)
    }
  }
}
