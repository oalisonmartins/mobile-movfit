export const MEAL_FIT_STATUSES = ["ON_TARGET", "CLOSE", "OFF_TARGET"] as const

export const MEAL_PLAN_HINTS = [
  "EMPTY_MEAL",
  "MISSING_PROTEIN_SOURCE",
  "MISSING_CARBOHYDRATE_SOURCE",
  "MISSING_FAT_SOURCE",
  "FIXED_AMOUNTS_EXCEED_TARGET",
  "TOO_MANY_CALORIES",
  "TOO_FEW_CALORIES",
] as const

export const FOOD_SUGGESTION_REASONS = [
  "CLOSES_PROTEIN_GAP",
  "CLOSES_CARBOHYDRATE_GAP",
  "CLOSES_FAT_GAP",
  "CLOSES_CALORIE_GAP",
  "ADDS_FIBER",
] as const

export const HOUSEHOLD_UNITS = [
  "UNIT",
  "SLICE",
  "FILLET",
  "TABLESPOON",
  "TEASPOON",
  "SERVING_SPOON",
  "LADLE",
  "CUP",
  "GLASS",
  "SERVING",
] as const

export const FOOD_TAGS = [
  "ANIMAL_ORIGIN",
  "CONTAINS_MEAT",
  "CONTAINS_RED_MEAT",
  "CONTAINS_FISH_OR_SEAFOOD",
  "CONTAINS_MILK",
  "CONTAINS_LACTOSE",
  "CONTAINS_EGG",
  "CONTAINS_GLUTEN",
  "CONTAINS_PEANUT",
  "CONTAINS_TREE_NUTS",
  "CONTAINS_SOY",
  "HIGH_SUGAR",
  "HIGH_SODIUM",
  "RAW_INGREDIENT",
  "ULTRA_PROCESSED",
  "OFFAL",
  "FRIED",
] as const

export type MealFitStatus = (typeof MEAL_FIT_STATUSES)[number]
export type MealPlanHint = (typeof MEAL_PLAN_HINTS)[number]
export type FoodSuggestionReason = (typeof FOOD_SUGGESTION_REASONS)[number]
export type HouseholdUnit = (typeof HOUSEHOLD_UNITS)[number]
export type FoodTag = (typeof FOOD_TAGS)[number]
