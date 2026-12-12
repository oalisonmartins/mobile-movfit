import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UnarchiveRecipeService {
  async execute(recipeId: string): Promise<void> {
    try {
      await protectedApi.patch<void>(`/recipes/me/${recipeId}/unarchive`)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
