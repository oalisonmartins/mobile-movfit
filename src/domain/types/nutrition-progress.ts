import type { DayType } from "@/domain/enums/macro-target"
import type { NutritionProgressKey } from "@/domain/enums/nutrition"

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
