import type { NutritionEntry } from "@/types/nutrition-entry"

export interface MacroTotals {
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
}

const EMPTY_TOTALS: MacroTotals = {
  calories: 0,
  proteinsInGrams: 0,
  carbohydratesInGrams: 0,
  fatsInGrams: 0,
}

export const sumEntriesMacros = (entries: NutritionEntry[]) =>
  entries.reduce<MacroTotals>(
    (totals, entry) => ({
      calories: totals.calories + entry.macros.calories,
      proteinsInGrams:
        totals.proteinsInGrams + (entry.macros.proteinsInGrams ?? 0),
      carbohydratesInGrams:
        totals.carbohydratesInGrams + (entry.macros.carbohydratesInGrams ?? 0),
      fatsInGrams: totals.fatsInGrams + (entry.macros.fatsInGrams ?? 0),
    }),
    EMPTY_TOTALS,
  )
