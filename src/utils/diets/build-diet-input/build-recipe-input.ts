import { UnitSystem } from "@/domain/enums/profile"
import { DietMealRecipeInput } from "@/domain/types/diet-input"
import { DraftMealRecipe } from "@/domain/types/draft-diet"
import { fromGrams } from "@/utils/units/from-grams"

export const buildRecipeInput = (
  recipe: DraftMealRecipe,
  unitSystem: UnitSystem,
): DietMealRecipeInput => {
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
    ingredientFoods: recipe.ingredients.map(ingredient => ({
      foodId: ingredient.foodId,
      amount: fromGrams(ingredient.grams, unitSystem),
    })),
  }
}
