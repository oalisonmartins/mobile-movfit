import type {
  FoodSuggestionReason,
  FoodTag,
  HouseholdUnit,
  MealFitStatus,
  MealGuidance,
  MealIssue,
  MealPlanHint,
  NutrientStatus,
} from "@/enums/meal-planner"
import type { UnitSystem } from "@/enums/profile"
import type { DietMealRecipeInput } from "@/types/diet-input"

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

export interface NutrientEvaluation {
  target: number
  total: number
  /** Quanto falta (positivo) ou passou (negativo). */
  remaining: number
  status: NutrientStatus
  /** Quanto da meta foi atingido, de 0 a 1. */
  progress: number
}

export interface MacroEvaluations {
  proteinsInGrams: NutrientEvaluation
  carbohydratesInGrams: NutrientEvaluation
  fatsInGrams: NutrientEvaluation
}

export interface PlannedMealStatus {
  isOnTarget: boolean
  calories: NutrientEvaluation
  macros: MacroEvaluations
  issue: MealIssue | null
  guidance: MealGuidance | null
}

export interface PlannedDayStatus {
  calories: NutrientEvaluation
  macros: MacroEvaluations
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
  status: PlannedMealStatus
  foods: PlannedFood[]
  recipesNutrients: PlannerNutrients
  suggestions: PlannedFoodSuggestion[]
}

export interface DietPortionPlan {
  unitSystem: UnitSystem
  dailyTarget: PlannerNutrients
  totals: PlannerNutrients
  fit: PlannerFit
  status: PlannedDayStatus
  meals: PlannedMeal[]
}

export interface DietPortionsMealFoodInput {
  foodId: string
  amount?: number
  /** Quantidade ✦ que a tela está mostrando: a API evita mudá-la muito. */
  currentAmount?: number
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
