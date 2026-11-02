export interface MealFoodDraft {
  foodId: string
  name: string
  grams: number
  caloriesPer100g: number
}

export interface MealDraft {
  key: string
  typeId?: string
  name: string
  time: string
  foods: MealFoodDraft[]
}
