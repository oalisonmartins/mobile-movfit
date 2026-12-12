import type { Diet } from "@/domain/types/diet"
import type { DietInput } from "@/domain/types/diet-input"
import type { DietResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDiet } from "@/utils/diets/parse-diet"

export class CreateDietService {
  async execute(input: DietInput): Promise<Diet> {
    try {
      const {
        data: { diet },
      } = await protectedApi.post<DietResponse>("/diets", input)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
