export interface MealFoodDraft {
  foodId: string
  name: string
  grams: number
  caloriesPer100g: number
}

export interface MealPlannedFoodDraft extends MealFoodDraft {
  isAmountAutomatic: boolean
}

export interface MealRecipeDraft {
  key: string
  /** Preenchido apenas quando a receita já existe no backend. */
  recipeId?: string
  name: string
  description?: string
  ingredients: MealFoodDraft[]
}

export interface MealDraft {
  key: string
  typeId?: string
  name: string
  time: string
  foods: MealPlannedFoodDraft[]
  recipes: MealRecipeDraft[]
}
