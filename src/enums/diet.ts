export const DIET_GOALS = ["BULKING", "CUTTING", "WEIGHT_LOSS", "MAINTENANCE"] as const

export const GENERATION_TYPES = ["MANUAL", "AUTO"] as const

export const DIET_TYPES = [
  "STANDARD",
  "VEGETARIAN",
  "VEGAN",
  "PESCATARIAN",
  "KETO",
  "LOW_CARB",
  "MEDITERRANEAN",
] as const

export type DietGoal = (typeof DIET_GOALS)[number]
export type GenerationType = (typeof GENERATION_TYPES)[number]
export type DietType = (typeof DIET_TYPES)[number]
