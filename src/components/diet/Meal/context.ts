import { createContext, useContext } from "react"
import type { MealStatus } from "@/constants/meal-status"
import type { DietMeal, DietMealFood } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"

interface MealContextValue {
  meal: DietMeal
  entries: NutritionEntry[]
  status: MealStatus
  pendingPlannedFoods: DietMealFood[]
  plannedCalories: number
  loggedCalories: number
  isLogging: boolean
  isCollapsed: boolean
  onToggleCollapsed: () => void
  onReorderEntries: (from: number, to: number) => void
  onAddFood: () => void
  onLogPlannedFoods: (foods: DietMealFood[]) => void
}

export const MealContext = createContext<MealContextValue | null>(null)

export const useMeal = () => {
  const context = useContext(MealContext)

  if (!context) throw new Error("Meal parts must be used inside Meal.Root")

  return context
}
