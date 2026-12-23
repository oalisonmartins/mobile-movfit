import type { RecipeCategory } from "@/shared/constants/recipe-categories"

export interface RecipeMacros {
  calories: number
  proteins: number
  carbs: number
  fats: number
}

export interface RecipeIngredientDraft {
  foodId: string
  name: string
  amount: string
  macrosPerUnit: RecipeMacros
}

export interface RecipeDraft {
  name: string
  description: string
  coverImageUrl: string | null
  category: RecipeCategory | null
  ingredients: RecipeIngredientDraft[]
}
