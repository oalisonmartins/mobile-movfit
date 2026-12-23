import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class UnarchiveRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<
      RecipeRepository,
      "unarchiveRecipe"
    >,
  ) {}

  execute(recipeId: string): Promise<void> {
    return this.recipeRepository.unarchiveRecipe(recipeId)
  }
}
