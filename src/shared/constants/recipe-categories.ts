export const RECIPE_CATEGORIES = [
  "BREAKFAST",
  "LUNCH",
  "SNACK",
  "DINNER",
] as const

export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number]
