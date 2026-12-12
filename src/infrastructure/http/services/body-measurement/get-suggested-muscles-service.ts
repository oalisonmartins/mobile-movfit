import type { SuggestedMuscles } from "@/domain/types/body-measurement"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetSuggestedMusclesService {
  async execute(): Promise<SuggestedMuscles["suggestedMuscles"]> {
    try {
      const {
        data: { suggestedMuscles },
      } = await protectedApi.get<SuggestedMuscles>(
        "/body-measurements/me/suggested-muscles",
      )

      return suggestedMuscles
    } catch (error) {
      throw toApiError(error)
    }
  }
}
