export interface DraftMealFood {
  foodId: string
  name: string
  grams: number
  caloriesPer100g: number
}

export interface DraftMealPlannedFood extends DraftMealFood {
  isAmountAutomatic: boolean
}

export interface DraftMealRecipe {
  key: string
  recipeId?: string
  name: string
  description?: string
  ingredients: DraftMealFood[]
}

export interface DraftMeal {
  key: string
  typeId?: string
  name: string
  time: string
  foods: DraftMealPlannedFood[]
  recipes: DraftMealRecipe[]
}
