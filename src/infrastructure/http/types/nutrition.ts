import type {
  NutritionEntry,
  NutritionProgressItem,
} from "@/shared/contracts/nutrition"
import type { DayType } from "@/shared/enums/macro-target"

export interface NutritionProgressResponse {
  nutritionProgress: NutritionProgressItem[]
  dayType?: DayType | null
}

export interface NutritionEntriesResponse {
  nutritionEntries: NutritionEntry[]
}

export interface NutritionEntryResponse {
  nutritionEntry: NutritionEntry
}
