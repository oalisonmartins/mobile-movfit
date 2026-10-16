export type NutritionEntry = {
  id: string
  date: string
  dietId: string
  mealId: string
  amountConsumedInGrams: number
  macros: {
    calories: number
    carbohydratesInGrams: number | null
    fatsInGrams: number | null
    proteinsInGrams: number | null
    fibersInGrams: number | null
    addedSugarsInGrams: number | null
    totalSugarsInGrams: number | null
  }
  food: {
    id: string
    name: string
  }
}
