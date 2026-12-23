import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class ArchiveRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "archiveRecipe">,
  ) {}

  execute(recipeId: string): Promise<void> {
    return this.recipeRepository.archiveRecipe(recipeId)
  }
}
