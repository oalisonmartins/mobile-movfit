import type { DayType } from "@/shared/enums/macro-target"
import type { NutritionProgressKey } from "@/shared/enums/nutrition"

export interface NutritionProgressItem {
  key: NutritionProgressKey
  label: string
  unit: string
  target: number
  consumed: number
  progress: number
}

export interface NutritionProgress {
  items: NutritionProgressItem[]
  dayType: DayType | null
}
