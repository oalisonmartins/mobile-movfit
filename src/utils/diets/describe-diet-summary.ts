import type { DietSummary } from "@/types/diet"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { formatNumber } from "@/utils/numbers/format-number"

export const describeDietSummary = (diet: DietSummary) => {
  const macros = `${formatNumber(diet.totalCalories)} kcal · P ${formatNumber(diet.totalProteinsInGrams)} g · C ${formatNumber(diet.totalCarbohydratesInGrams)} g · G ${formatNumber(diet.totalFatsInGrams)} g`

  if (!diet.createdAt) {
    return macros
  }

  return `Criada em ${formatInTimezone(new Date(diet.createdAt), "d MMM yyyy")} · ${macros}`
}
