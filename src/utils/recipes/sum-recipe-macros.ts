import type { RecipeIngredientFood } from "@/domain/types/recipe"

export const sumRecipeMacros = (ingredientFoods: RecipeIngredientFood[]) => {
  return ingredientFoods.reduce(
    (total, ingredient) => ({
      calories: total.calories + ingredient.calories,
      proteins: total.proteins + ingredient.proteinsInGrams,
      carbs: total.carbs + ingredient.carbohydratesInGrams,
      fats: total.fats + ingredient.fatsInGrams,
    }),
    {
      calories: 0,
      proteins: 0,
      carbs: 0,
      fats: 0,
    },
  )
}
