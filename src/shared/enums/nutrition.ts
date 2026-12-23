export const NUTRITION_PROGRESS_KEYS = [
  "calories",
  "proteins",
  "carbohydrates",
  "fats",
  "fibers",
  "added_sugars",
  "total_sugars",
] as const

export type NutritionProgressKey = (typeof NUTRITION_PROGRESS_KEYS)[number]
