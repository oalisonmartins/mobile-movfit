import type { RecipeInput } from "@/domain/types/recipe"
import type { RecipeDraft } from "@/domain/types/recipe-draft"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

export const buildRecipeInput = (draft: RecipeDraft): RecipeInput => {
  const description = draft.description.trim()

  // biome-ignore format: ternário legível
  return {
    name: draft.name.trim(),
    description: description.length > 0
      ? description
      : null,
    coverImageUrl: draft.coverImageUrl,
    category: draft.category,
    ingredientFoods: draft.ingredients.map(ingredient => ({
      foodId: ingredient.foodId,
      amount: parseDecimal(ingredient.amount),
    })),
  }
}
