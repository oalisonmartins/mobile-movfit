export interface DietMealFoodInput {
  foodId: string
  amount?: number
}

export interface DietMealRecipeInput {
  recipeId?: string
  name?: string
  description?: string
  coverImageUrl?: string
  category?: string
  ingredientFoods?: DietMealFoodInput[]
}

export interface DietMealInput {
  name: string
  scheduledTimeInSeconds: number
  foods: DietMealFoodInput[]
  recipes?: DietMealRecipeInput[]
}

export interface DietInput {
  name?: string
  meals: DietMealInput[]
}
