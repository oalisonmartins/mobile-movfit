import type { Diet } from "@/domain/types/diet"
import type { ActiveDietResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDiet } from "@/utils/diets/parse-diet"

export class GetActiveDietService {
  async execute(): Promise<Diet | null> {
    try {
      const {
        data: { diet },
      } = await protectedApi.get<ActiveDietResponse>("/diets/me/active")

      return diet ? parseDiet(diet) : null
    } catch (error) {
      throw toApiError(error)
    }
  }
}
