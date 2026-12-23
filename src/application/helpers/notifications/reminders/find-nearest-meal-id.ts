import type { DietMeal } from "@/shared/types/diet"

type MealSlot = Pick<DietMeal, "id" | "scheduledTimeInSeconds">

// The nearest slot owns the window between the midpoints to its neighbours, so food logged at 11:00 counts for a 12:30 lunch.
export function findNearestMealId(
  meals: MealSlot[],
  timeInSeconds: number,
): string | undefined {
  return meals.reduce<MealSlot | undefined>((nearest, meal) => {
    return nearest === undefined ||
      Math.abs(meal.scheduledTimeInSeconds - timeInSeconds) <
        Math.abs(nearest.scheduledTimeInSeconds - timeInSeconds)
      ? meal
      : nearest
  }, undefined)?.id
}
