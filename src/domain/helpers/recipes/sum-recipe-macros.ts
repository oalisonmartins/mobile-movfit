import type { RecipeIngredientFood } from "@/shared/types/recipe"

export function sumRecipeMacros(ingredientFoods: RecipeIngredientFood[]) {
  return ingredientFoods.reduce(
    (total, ingredient) => {
      return {
        calories: total.calories + ingredient.calories,
        proteins: total.proteins + ingredient.proteinsInGrams,
        carbs: total.carbs + ingredient.carbohydratesInGrams,
        fats: total.fats + ingredient.fatsInGrams,
      }
    },
    {
      calories: 0,
      proteins: 0,
      carbs: 0,
      fats: 0,
    },
  )
}
