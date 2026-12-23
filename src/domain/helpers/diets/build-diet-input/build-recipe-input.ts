import { fromGrams } from "@/domain/helpers/units/from-grams"
import { UnitSystem } from "@/shared/enums/profile"
import { DietMealRecipeInput } from "@/shared/types/diet-input"
import { DraftMealRecipe } from "@/shared/types/draft-diet"

export function buildRecipeInput(
  recipe: DraftMealRecipe,
  unitSystem: UnitSystem,
): DietMealRecipeInput {
  if (recipe.recipeId) {
    return {
      recipeId: recipe.recipeId,
    }
  }

  const recipeDescription = recipe.description?.trim()

  // biome-ignore format: ternário legível
  return {
    name: recipe.name.trim(),
    description: recipeDescription
      ? recipe.description?.trim()
      : undefined,
    ingredientFoods: recipe.ingredients.map(ingredient =>  { return ({
      foodId: ingredient.foodId,
      amount: fromGrams(ingredient.grams, unitSystem),
    }) }),
  }
}
