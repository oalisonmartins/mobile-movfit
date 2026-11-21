import { isRecipeCategory } from "@/constants/recipe-categories"
import type { Recipe } from "@/types/recipe"
import type { RecipeDraft } from "@/types/recipe-draft"

const divideByAmount = (value: number, amount: number) =>
  amount > 0 ? value / amount : 0

export const createRecipeDraft = (recipe?: Recipe): RecipeDraft => {
  if (!recipe)
    return {
      name: "",
      description: "",
      coverImageUrl: null,
      category: null,
      ingredients: [],
    }

  return {
    name: recipe.name,
    description: recipe.description ?? "",
    coverImageUrl: recipe.coverImageUrl,
    category: isRecipeCategory(recipe.category) ? recipe.category : null,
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
