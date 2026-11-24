export const CALORIE_TOLERANCE = 0.07 as const
export const MACRO_TOLERANCE = 0.1 as const

export const MEAL_MACRO_KEYS = [
  "proteinsInGrams",
  "carbohydratesInGrams",
  "fatsInGrams",
] as const

export type MealMacroKey = (typeof MEAL_MACRO_KEYS)[number]

export const MISSING_SOURCE_HINTS = [
  "MISSING_PROTEIN_SOURCE",
  "MISSING_CARBOHYDRATE_SOURCE",
  "MISSING_FAT_SOURCE",
] as const

export type MissingSourceHint = (typeof MISSING_SOURCE_HINTS)[number]
