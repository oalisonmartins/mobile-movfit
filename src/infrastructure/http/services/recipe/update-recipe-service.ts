import type { Recipe } from "@/domain/types/recipe"
import type {
  RecipeResponse,
  UpdateRecipeInput,
} from "@/infrastructure/http/types/recipe"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateRecipeService {
  async execute({ recipeId, recipe }: UpdateRecipeInput): Promise<Recipe> {
    try {
      const { data } = await protectedApi.patch<RecipeResponse>(
        `/recipes/me/${recipeId}`,
        recipe,
      )

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  }
}
