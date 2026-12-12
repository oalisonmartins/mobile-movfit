import type { DietMeal } from "@/domain/types/diet"
import type { DietMealsResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetDietMealsService {
  async execute(dietId: string): Promise<DietMeal[]> {
    try {
      const {
        data: { meals },
      } = await protectedApi.get<DietMealsResponse>(`/diets/me/${dietId}/meals`)

      return meals
    } catch (error) {
      throw toApiError(error)
    }
  }
}
