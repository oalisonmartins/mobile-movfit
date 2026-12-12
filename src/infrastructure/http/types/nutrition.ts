import type { DayType } from "@/domain/enums/macro-target"
import type { NutritionEntry } from "@/domain/types/nutrition-entry"
import type { NutritionProgressItem } from "@/domain/types/nutrition-progress"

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

export interface CreateNutritionEntryInput {
  consumedAt: string
  amountConsumed: number
  foodId: string
  mealId?: string
  dietId?: string
}

export interface GetNutritionLoggedDaysInput {
  from: string
  to: string
}
