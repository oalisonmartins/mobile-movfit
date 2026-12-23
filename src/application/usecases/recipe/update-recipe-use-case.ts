import type { UpdateRecipeInput } from "@/shared/contracts/inputs/recipe"
import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"
import type { Recipe } from "@/shared/types/recipe"

export class UpdateRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "updateRecipe">,
  ) {}

  execute(input: UpdateRecipeInput): Promise<Recipe> {
    return this.recipeRepository.updateRecipe(input)
  }
}
