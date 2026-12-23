import type { RecipeCategory } from "@/application/adapters/recipe"
import type { ToneName } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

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
