import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"
import type { Recipe, RecipeInput } from "@/shared/types/recipe"

export class CreateRecipeUseCase {
  constructor(
    private readonly recipeRepository: Pick<RecipeRepository, "createRecipe">,
  ) {}

  execute(input: RecipeInput): Promise<Recipe> {
    return this.recipeRepository.createRecipe(input)
  }
}
