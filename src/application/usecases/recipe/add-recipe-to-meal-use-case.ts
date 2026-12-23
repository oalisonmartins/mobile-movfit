import type { MealRecipeInput } from "@/shared/contracts/inputs/recipe"
import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class AddRecipeToMealUseCase {
  constructor(
    private readonly recipeRepository: Pick<
      RecipeRepository,
      "addRecipeToMeal"
    >,
  ) {}

  execute(input: MealRecipeInput): Promise<void> {
    return this.recipeRepository.addRecipeToMeal(input)
  }
}
