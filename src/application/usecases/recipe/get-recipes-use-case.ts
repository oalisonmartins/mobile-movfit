import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"
import type { RecipesResult } from "@/shared/types/recipe"

export class GetRecipesUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "getRecipes">,
  ) {}

  execute(isArchived?: boolean): Promise<RecipesResult> {
    return this.recipeRepository.getRecipes(isArchived)
  }
}
