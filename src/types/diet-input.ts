export interface DietMealFoodInput {
  foodId: string
  amountInGrams: number
}

export interface DietMealInput {
  name: string
  scheduledTimeInSeconds: number
  foods: DietMealFoodInput[]
}

export interface DietInput {
  name?: string
  meals: DietMealInput[]
}
