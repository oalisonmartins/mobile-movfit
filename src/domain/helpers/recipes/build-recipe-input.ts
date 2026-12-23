import { parseDecimal } from "@/shared/helpers/parse-decimal"
import type { RecipeInput } from "@/shared/types/recipe"
import type { RecipeDraft } from "@/shared/types/recipe-draft"

export function buildRecipeInput(draft: RecipeDraft): RecipeInput {
  const description = draft.description.trim()

  // biome-ignore format: ternário legível
  return {
    name: draft.name.trim(),
    description: description.length > 0
      ? description
      : null,
    coverImageUrl: draft.coverImageUrl,
    category: draft.category,
    ingredientFoods: draft.ingredients.map(ingredient =>  { return ({
      foodId: ingredient.foodId,
      amount: parseDecimal(ingredient.amount),
    }) }),
  }
}
