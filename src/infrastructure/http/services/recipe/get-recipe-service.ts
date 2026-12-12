import type { RecipeResponse } from "@/infrastructure/http/types/recipe"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetRecipeService {
  async execute(recipeId: string): Promise<RecipeResponse> {
    try {
      const { data } = await protectedApi.get<RecipeResponse>(
        `/recipes/me/${recipeId}`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }
}
