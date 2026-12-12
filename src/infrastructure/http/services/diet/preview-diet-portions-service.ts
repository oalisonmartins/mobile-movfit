import type { DietPortionPlan } from "@/domain/types/diet-portion-plan"
import type { PreviewDietPortionsInput } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class PreviewDietPortionsService {
  async execute({
    portions,
    signal,
  }: PreviewDietPortionsInput): Promise<DietPortionPlan> {
    try {
      const { data } = await protectedApi.post<{
        dietPortions: DietPortionPlan
      }>("/diets/me/portions", portions, { signal })

      return data.dietPortions
    } catch (error) {
      throw toApiError(error)
    }
  }
}
