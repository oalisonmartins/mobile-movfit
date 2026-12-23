import { isRecipeCategory } from "@/domain/helpers/recipes/is-recipe-category"
import type { Recipe } from "@/shared/types/recipe"
import type { RecipeDraft } from "@/shared/types/recipe-draft"
import { divideByAmount } from "./divide-by-amount"

export function createRecipeDraft(recipe?: Recipe): RecipeDraft {
  if (!recipe) {
    return {
      name: "",
      description: "",
      coverImageUrl: null,
      category: null,
      ingredients: [],
    }
  }

  // biome-ignore format: ternário legível
  const category = isRecipeCategory(recipe.category)
    ? recipe.category
    : null

  return {
    name: recipe.name,
    description: recipe.description ?? "",
    coverImageUrl: recipe.coverImageUrl,
    category,
    ingredients: recipe.ingredientFoods.map(ingredient => {
      return {
        foodId: ingredient.foodId,
        name: ingredient.name,
        amount: String(ingredient.amount),
        macrosPerUnit: {
          calories: divideByAmount(ingredient.calories, ingredient.amount),
          proteins: divideByAmount(
            ingredient.proteinsInGrams,
            ingredient.amount,
          ),
          carbs: divideByAmount(
            ingredient.carbohydratesInGrams,
            ingredient.amount,
          ),
          fats: divideByAmount(ingredient.fatsInGrams, ingredient.amount),
        },
      }
    }),
  }
}
