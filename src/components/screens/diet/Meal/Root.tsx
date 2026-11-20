import type { ReactNode } from "react"
import { useUnistyles } from "react-native-unistyles"
import { Panel } from "@/components/common/Panel"
import type { MealStatus } from "@/constants/meal-status"
import type { DietMeal, DietMealFood } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"
import { getPendingPlannedFoods } from "@/utils/nutrition/get-pending-planned-foods"
import { MealContext } from "./context"

type Props = {
  meal: DietMeal
  entries: NutritionEntry[]
  status: MealStatus
  isLogging: boolean
  isCollapsed: boolean
  onToggleCollapsed: () => void
  onReorderEntries: (from: number, to: number) => void
  onAddFood: () => void
  onLogPlannedFoods: (foods: DietMealFood[]) => void
  children: ReactNode
}

export const Root = ({
  meal,
  entries,
  status,
  isLogging,
  isCollapsed,
  onToggleCollapsed,
  onReorderEntries,
  onAddFood,
  onLogPlannedFoods,
  children,
}: Props) => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  const plannedCalories = meal.foods.reduce(
    (total, food) => total + food.calories,
    0,
  )
  const loggedCalories = entries.reduce(
    (total, entry) => total + entry.macros.calories,
    0,
  )
  const pendingPlannedFoods = getPendingPlannedFoods(meal.foods, entries)

  return (
    <MealContext.Provider
      value={{
        meal,
        entries,
        status,
        pendingPlannedFoods,
        plannedCalories,
        loggedCalories,
        isLogging,
        isCollapsed,
        onToggleCollapsed,
        onReorderEntries,
        onAddFood,
        onLogPlannedFoods,
      }}
    >
      <Panel.Root
        padding={sizes.panel.padding - 2}
        style={
          status === "current"
            ? { borderColor: colors.diet.currentBorder, borderWidth: 1.5 }
            : undefined
        }
      >
        {children}
      </Panel.Root>
    </MealContext.Provider>
  )
}
