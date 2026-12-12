import type { Diet } from "@/domain/types/diet"
import type { DietResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDiet } from "@/utils/diets/parse-diet"

export class GetDietService {
  async execute(dietId: string): Promise<Diet> {
    try {
      const {
        data: { diet },
      } = await protectedApi.get<DietResponse>(`/diets/me/${dietId}`)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
