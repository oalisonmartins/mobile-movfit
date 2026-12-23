import type { UnitSystem } from "@/shared/enums/profile"

export interface RecipeIngredientFood {
  foodId: string
  name: string
  amount: number
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
  fibersInGrams: number | null
  addedSugarsInGrams: number | null
  totalSugarsInGrams: number | null
}

export interface Recipe {
  id: string
  name: string
  description: string | null
  coverImageUrl: string | null
  category: string | null
  archivedAt: string | null
  createdAt: string
  ingredientFoods: RecipeIngredientFood[]
}

export interface RecipeIngredientInput {
  foodId: string
  amount: number
}

export interface RecipeInput {
  name: string
  description?: string | null
  coverImageUrl?: string | null
  category?: string | null
  ingredientFoods: RecipeIngredientInput[]
}

export interface RecipesResult {
  unitSystem: UnitSystem
  recipes: Recipe[]
}
