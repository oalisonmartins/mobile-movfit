import type { WeightLog } from "@/domain/types/weight"
import type {
  RegisterWeightInput,
  WeightLogResponse,
} from "@/infrastructure/http/types/weight"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class RegisterWeightService {
  async execute(input: RegisterWeightInput): Promise<WeightLog> {
    try {
      const {
        data: { weightLog },
      } = await protectedApi.post<WeightLogResponse>("/weight-logs", input)

      return weightLog
    } catch (error) {
      throw toApiError(error)
    }
  }
}
