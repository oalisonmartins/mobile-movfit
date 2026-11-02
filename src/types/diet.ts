import { DietType } from "@/enums/diet"
import { FoodSource } from "@/enums/food"
import { Goal } from "@/enums/profile"

export type Diet = {
  id: string
  name: string | null
  goal: Goal
  isActive: boolean
  macros: {
    totalCalories: number
    totalProteinsInGrams: number
    totalCarbohydratesInGrams: number
    totalFatsInGrams: number
    totalFibersInGrams: number
    totalAddedSugarsInGrams: number
    totalSugarsInGrams: number
  }
}

export type ActiveDiet = Diet & {
  meals: DietMeal[]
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
  // TODO: backend ainda não retorna createdAt no DietPresenter (o campo existe no schema Prisma)
  createdAt?: string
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
  amountInGrams: number
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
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
}

export interface CreateDietPreferenceInput {
  dietType: DietType
  mealsPerDay: number
  restrictions?: string[]
  allergies?: string[]
}

export interface UpdateDietPreferenceInput extends Partial<CreateDietPreferenceInput> {}
