export interface DietMealFoodInput {
  foodId: string
  amountInGrams: number
}

/**
 * Uma receita é enviada de uma das duas formas:
 * - `recipeId`, para vincular uma receita já existente;
 * - `name` + `ingredientFoods`, para criar uma receita nova junto com a dieta.
 */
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
