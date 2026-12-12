import type { DietMeal } from "@/domain/types/diet"

type MealSlot = Pick<DietMeal, "id" | "scheduledTimeInSeconds">

// The nearest slot owns the window between the midpoints to its neighbours, so food logged at 11:00 counts for a 12:30 lunch.
export const findNearestMealId = (
  meals: MealSlot[],
  timeInSeconds: number,
): string | undefined =>
  meals.reduce<MealSlot | undefined>(
    (nearest, meal) =>
      nearest === undefined ||
      Math.abs(meal.scheduledTimeInSeconds - timeInSeconds) <
        Math.abs(nearest.scheduledTimeInSeconds - timeInSeconds)
        ? meal
        : nearest,
    undefined,
  )?.id
