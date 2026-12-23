import { NutritionProgressKey } from "@/shared/enums/nutrition"

export const MACRO_KEYS = ["proteins", "carbohydrates", "fats"] as const

export type MacroKey = (typeof MACRO_KEYS)[number]

export interface NutrientConfig {
  key: NutritionProgressKey
  label: string
  isLimit: boolean
}

export const CALORIES_PER_GRAM: Record<MacroKey, number> = {
  proteins: 4,
  carbohydrates: 4,
  fats: 9,
}
