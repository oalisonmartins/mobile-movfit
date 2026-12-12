import type { NutritionProgress } from "@/domain/types/nutrition-progress"
import type { NutritionProgressResponse } from "@/infrastructure/http/types/nutrition"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetNutritionProgressService {
  async execute(date: string): Promise<NutritionProgress> {
    try {
      const {
        data: { nutritionProgress, dayType },
      } = await protectedApi.get<NutritionProgressResponse>(
        "/nutrition-logs/me/progress",
        { params: { date } },
      )

      return {
        items: nutritionProgress,
        dayType: dayType ?? null,
      }
    } catch (error) {
      throw toApiError(error)
    }
  }
}
