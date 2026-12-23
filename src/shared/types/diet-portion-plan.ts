import type {
  FoodSuggestionReason,
  FoodTag,
  HouseholdUnit,
  MealFitStatus,
  MealPlanHint,
} from "@/shared/enums/meal-planner"
import type { UnitSystem } from "@/shared/enums/profile"
import type { DietMealRecipeInput } from "@/shared/types/diet-input"

export interface PlannerNutrients {
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
  fibersInGrams: number
}

export interface PlannerFitDeviation {
  calories: number
  proteinsInGrams: number
  carbohydratesInGrams: number
  fatsInGrams: number
}

export interface PlannerFit {
  status: MealFitStatus
  deviation: PlannerFitDeviation
}

export interface HouseholdMeasure {
  unit: HouseholdUnit
  quantity: number
  amountPerUnit: number
}

export interface PlannerFoodSummary {
  id: string
  name: string
}

export interface PlannedFood {
  food: PlannerFoodSummary
  amount: number
  isLocked: boolean
  householdMeasure: HouseholdMeasure | null
  nutrients: PlannerNutrients
  conflictingTags: FoodTag[]
}

export interface PlannedFoodSuggestion {
  food: PlannerFoodSummary
  amount: number
  householdMeasure: HouseholdMeasure | null
  reason: FoodSuggestionReason
  resultingStatus: MealFitStatus
  isFromHistory: boolean
}

export interface PlannedMeal {
  name: string
  scheduledTimeInSeconds: number
  target: PlannerNutrients
  totals: PlannerNutrients
  fit: PlannerFit
  hints: MealPlanHint[]
  foods: PlannedFood[]
  recipesNutrients: PlannerNutrients
  suggestions: PlannedFoodSuggestion[]
}

export interface DietPortionPlan {
  unitSystem: UnitSystem
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
  fit: PlannerFit
  meals: PlannedMeal[]
  unrecognizedLabels: string[]
}

export interface DietPortionsMealFoodInput {
  foodId: string
  amount?: number
}

export interface DietPortionsMealInput {
  name: string
  scheduledTimeInSeconds: number
  foods: DietPortionsMealFoodInput[]
  recipes?: DietMealRecipeInput[]
}

export interface DietPortionsInput {
  meals: DietPortionsMealInput[]
}
