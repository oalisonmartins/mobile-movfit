import { parseDecimal } from "@/shared/helpers/parse-decimal"
import type {
  RecipeIngredientDraft,
  RecipeMacros,
} from "@/shared/types/recipe-draft"

export function sumRecipeDraftMacros(
  ingredients: RecipeIngredientDraft[],
): RecipeMacros {
  return ingredients.reduce(
    (total, ingredient) => {
      const amount = parseDecimal(ingredient.amount)

      // biome-ignore format: ternário legível
      const safeAmount = Number.isFinite(amount)
        ? amount
        : 0

      return {
        calories:
          total.calories + ingredient.macrosPerUnit.calories * safeAmount,
        proteins:
          total.proteins + ingredient.macrosPerUnit.proteins * safeAmount,
        carbs: total.carbs + ingredient.macrosPerUnit.carbs * safeAmount,
        fats: total.fats + ingredient.macrosPerUnit.fats * safeAmount,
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
