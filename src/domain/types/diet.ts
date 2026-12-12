import { DietType } from "@/domain/enums/diet"
import { FoodSource } from "@/domain/enums/food"
import { Goal } from "@/domain/enums/profile"

export type Diet = {
  id: string
  name: string | null
  goal: Goal
  isActive: boolean
  macroTargetId: string
  totalCalories: number
  totalProteinsInGrams: number
  totalCarbohydratesInGrams: number
  totalFatsInGrams: number
  totalFibersInGrams: number
  totalAddedSugarsInGrams: number
  totalSugarsInGrams: number
  createdAt: Date
}

export interface DietSummary {
  id: string
  name: string | null
  goal: Goal
  isActive: boolean
  totalCalories: number
  totalProteinsInGrams: number
  totalCarbohydratesInGrams: number
  totalFatsInGrams: number
  createdAt: Date
}

export type SerializedDiet = Omit<Diet, "createdAt"> & { createdAt: string }

export type SerializedDietSummary = Omit<DietSummary, "createdAt"> & {
  createdAt: string
}

export type DietPreference = {
  id: string
  allergies: string[]
  dietType: DietType
  mealsPerDay: number
  restrictions: string[]
}

export type DietMealFood = {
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

export type DietMealRecipe = {
  recipeId: string
  name: string
}

export type Food = {
  id: string
  name: string
  barcode: string | null
  brand: string | null
  source: FoodSource
  coverImageUrl: string | null
  nutriScore: string | null
  macros: {
    caloriesPer100g: number
    proteinsPer100g: number
    carbsPer100g: number
    fatsPer100g: number
    fibersPer100g: number
    addedSugarsPer100g: number
    totalSugarsPer100g: number
  }
}

export type DietMeal = {
  id: string
  name: string
  scheduledTimeInSeconds: number
  foods: DietMealFood[]
  recipes: DietMealRecipe[]
}

export interface CreateDietPreferenceInput {
  dietType: DietType
  mealsPerDay: number
  restrictions?: string[]
  allergies?: string[]
}

export interface UpdateDietPreferenceInput
  extends Partial<CreateDietPreferenceInput> {}

export type DietTab = "today" | "recipes"
