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
