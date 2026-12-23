import {
  RECIPE_CATEGORIES,
  type RecipeCategory,
} from "@/shared/constants/recipe-categories"
export function isRecipeCategory(
  value: string | null,
): value is RecipeCategory {
  return RECIPE_CATEGORIES.some(category => {
    return category === value
  })
}
