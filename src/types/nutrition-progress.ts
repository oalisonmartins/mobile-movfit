import type { NutritionProgressKey } from "@/enums/nutrition"

export interface NutritionProgressItem {
  key: NutritionProgressKey
  label: string
  unit: string
  target: number
  consumed: number
  progress: number
}
