import type { Recipe, RecipeInput } from "@/domain/types/recipe"
import type { RecipeResponse } from "@/infrastructure/http/types/recipe"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CreateRecipeService {
  async execute(input: RecipeInput): Promise<Recipe> {
    try {
      const { data } = await protectedApi.post<RecipeResponse>(
        "/recipes",
        input,
      )

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  }
}
