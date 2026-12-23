import { useState } from "react"
import { getMealStatuses } from "@/application/adapters/diet"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { getConsumedAt } from "@/application/helpers/nutrition/get-consumed-at"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetNutritionEntries } from "@/application/hooks/data/nutrition/use-get-nutrition-entries"
import { getSecondsSinceMidnight } from "@/shared/helpers/dates/get-seconds-since-midnight"

interface Input {
  date?: string
  mealId?: string
}

export function useLoggingMeal({ date: requestedDate, mealId }: Input) {
  const now = nowInTimezone()
  const today = toApiDate(now)
  const date = requestedDate ?? today
  const isToday = date === today
  const diet = useGetActiveDiet()
  const dietMeals = useGetDietMeals(diet.data?.id ?? "")
  const entries = useGetNutritionEntries(date)
  const [chosenMealId, setChosenMealId] = useState(mealId)

  const meals = dietMeals.data ?? []
  const mealStatuses = getMealStatuses({
    meals,
    entries: entries.data ?? [],
    isToday,
    nowInSeconds: getSecondsSinceMidnight(now),
  })
  const suggestedMeal =
    meals.find(meal => {
      return mealStatuses.get(meal.id) === "current"
    }) ??
    meals.find(meal => {
      return mealStatuses.get(meal.id) === "next"
    }) ??
    meals[0]
  const selectedMeal =
    meals.find(meal => {
      return meal.id === chosenMealId
    }) ?? suggestedMeal

  return {
    date,
    meals,
    selectedMeal,
    dietId: diet.data?.id,
    selectMeal: setChosenMealId,
    getConsumedAt: () => {
      return getConsumedAt({
        date,
        isToday,
        scheduledTimeInSeconds: selectedMeal?.scheduledTimeInSeconds,
      })
    },
  }
}

export type UseLoggingMealReturn = ReturnType<typeof useLoggingMeal>
