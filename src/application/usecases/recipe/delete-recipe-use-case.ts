import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class DeleteRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "deleteRecipe">,
  ) {}

  execute(recipeId: string): Promise<void> {
    return this.recipeRepository.deleteRecipe(recipeId)
  }
}
