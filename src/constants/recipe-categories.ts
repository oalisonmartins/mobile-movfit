import type { ToneName } from "@/constants/theme"
import type { IconName } from "@/presentation/components/shared/icon"

export const RECIPE_CATEGORIES = [
  "BREAKFAST",
  "LUNCH",
  "SNACK",
  "DINNER",
] as const

export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number]

export const RECIPE_CATEGORY_VISUALS: Record<
  RecipeCategory,
  { icon: IconName; tone: ToneName }
> = {
  BREAKFAST: { icon: "coffee", tone: "warning" },
  LUNCH: { icon: "utensils", tone: "success" },
  SNACK: { icon: "sparkle", tone: "pink" },
  DINNER: { icon: "bowl", tone: "info" },
}

export const UNCATEGORIZED_RECIPE_VISUAL: { icon: IconName; tone: ToneName } = {
  icon: "book",
  tone: "brand",
}

export const isRecipeCategory = (
  value: string | null,
): value is RecipeCategory =>
  RECIPE_CATEGORIES.some(category => category === value)
