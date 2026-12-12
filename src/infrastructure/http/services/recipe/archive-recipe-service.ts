import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ArchiveRecipeService {
  async execute(recipeId: string): Promise<void> {
    try {
      await protectedApi.patch<void>(`/recipes/me/${recipeId}/archive`)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
