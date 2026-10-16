import { DietGoal, DietType, GenerationType } from "@/enums/diet"
import { FoodSource } from "@/enums/food"

export type Diet = {
  id: string
  name: string | null
  goal: DietGoal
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

export type DietPreference = {
  id: string
  goal: DietGoal
  allergies: string[]
  dietType: DietType
  mealsPerDay: number
  restrictions: string[]
  generationType: GenerationType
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
  generationType: GenerationType
  goal: DietGoal
  mealsPerDay: number
  restrictions?: string[]
  allergies?: string[]
}

export interface UpdateDietPreferenceInput extends Partial<CreateDietPreferenceInput> {}
