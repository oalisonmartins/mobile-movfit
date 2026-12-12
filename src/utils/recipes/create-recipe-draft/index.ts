import { isRecipeCategory } from "@/constants/recipe-categories"
import type { Recipe } from "@/domain/types/recipe"
import type { RecipeDraft } from "@/domain/types/recipe-draft"
import { divideByAmount } from "./divide-by-amount"

export const createRecipeDraft = (recipe?: Recipe): RecipeDraft => {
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
    ingredients: recipe.ingredientFoods.map(ingredient => ({
      foodId: ingredient.foodId,
      name: ingredient.name,
      amount: String(ingredient.amount),
      macrosPerUnit: {
        calories: divideByAmount(ingredient.calories, ingredient.amount),
        proteins: divideByAmount(ingredient.proteinsInGrams, ingredient.amount),
        carbs: divideByAmount(
          ingredient.carbohydratesInGrams,
          ingredient.amount,
        ),
        fats: divideByAmount(ingredient.fatsInGrams, ingredient.amount),
      },
    })),
  }
}
