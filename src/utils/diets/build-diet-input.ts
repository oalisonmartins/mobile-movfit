import type { MealDraft } from "@/types/diet-draft"
import type { DietInput } from "@/types/diet-input"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"

interface BuildDietInputParams {
  name: string
  meals: MealDraft[]
}

export const buildDietInput = ({ name, meals }: BuildDietInputParams): DietInput => {
  return {
    ...(name.trim() ? { name: name.trim() } : {}),
    meals: meals.map(meal => ({
      name: meal.name.trim(),
      scheduledTimeInSeconds: parseClockToSeconds(meal.time),
      foods: meal.foods.map(food => ({ foodId: food.foodId, amountInGrams: food.grams })),
    })),
  }
}
