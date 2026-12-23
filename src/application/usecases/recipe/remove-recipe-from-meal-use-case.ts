import type { MealRecipeInput } from "@/shared/contracts/inputs/recipe"
import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class RemoveRecipeFromMealUseCase {
  constructor(
    private readonly recipeRepository: Pick<
      RecipeRepository,
      "removeRecipeFromMeal"
    >,
  ) {}

  execute(input: MealRecipeInput): Promise<void> {
    return this.recipeRepository.removeRecipeFromMeal(input)
  }
}
