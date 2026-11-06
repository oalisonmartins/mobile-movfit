import type { MacroKey } from "@/constants/nutrients"
import type { Diet } from "@/types/diet"

export type PlannedNutrients = Record<"calories" | MacroKey, number>

/**
 * Os totais planejados vêm calculados da dieta (já incluem os ingredientes das receitas),
 * em vez de serem somados de novo a partir das refeições.
 */
export const toPlannedNutrients = (diet: Diet): PlannedNutrients => ({
  calories: diet.totalCalories,
  proteins: diet.totalProteinsInGrams,
  carbohydrates: diet.totalCarbohydratesInGrams,
  fats: diet.totalFatsInGrams,
})
