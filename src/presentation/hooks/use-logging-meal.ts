import { useState } from "react"
import { useActiveDiet } from "@/presentation/hooks/data/diet/use-active-diet"
import { useDietMeals } from "@/presentation/hooks/data/diet/use-diet-meals"
import { useNutritionEntries } from "@/presentation/hooks/data/nutrition/use-nutrition-entries"
import { getSecondsSinceMidnight } from "@/utils/dates/get-seconds-since-midnight"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getMealStatuses } from "@/utils/meals/get-meal-statuses"
import { getConsumedAt } from "@/utils/nutrition/get-consumed-at"

interface Input {
  date?: string
  mealId?: string
}

export const useLoggingMeal = ({ date: requestedDate, mealId }: Input) => {
  const now = nowInTimezone()
  const today = toApiDate(now)
  const date = requestedDate ?? today
  const isToday = date === today
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(date)
  const [chosenMealId, setChosenMealId] = useState(mealId)

  const meals = dietMeals.data ?? []
  const mealStatuses = getMealStatuses({
    meals,
    entries: entries.data ?? [],
    isToday,
    nowInSeconds: getSecondsSinceMidnight(now),
  })
  const suggestedMeal =
    meals.find(meal => mealStatuses.get(meal.id) === "current") ??
    meals.find(meal => mealStatuses.get(meal.id) === "next") ??
    meals[0]
  const selectedMeal =
    meals.find(meal => meal.id === chosenMealId) ?? suggestedMeal

  return {
    date,
    meals,
    selectedMeal,
    dietId: diet.data?.id,
    selectMeal: setChosenMealId,
    getConsumedAt: () =>
      getConsumedAt({
        date,
        isToday,
        scheduledTimeInSeconds: selectedMeal?.scheduledTimeInSeconds,
      }),
  }
}

export type LoggingMeal = ReturnType<typeof useLoggingMeal>
