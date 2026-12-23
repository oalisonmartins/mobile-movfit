import type { RecipeDetail } from "@/shared/contracts/recipe-detail"
import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class GetRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "getRecipe">,
  ) {}

  execute(recipeId: string): Promise<RecipeDetail> {
    return this.recipeRepository.getRecipe(recipeId)
  }
}
