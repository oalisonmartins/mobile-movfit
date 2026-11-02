import type { ActiveDiet } from "@/types/diet"
import type { MealDraft } from "@/types/diet-draft"
import type { MealTypeOption } from "@/types/meal-type"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"

const GRAMS_REFERENCE = 100

interface CreateMealDraftsFromDietParams {
  diet: ActiveDiet
  mealTypeOptions: MealTypeOption[]
}

const normalizeName = (name: string) => name.trim().toLocaleLowerCase()

export const createMealDraftsFromDiet = ({ diet, mealTypeOptions }: CreateMealDraftsFromDietParams): MealDraft[] => {
  return diet.meals
    .slice()
    .sort((first, second) => first.scheduledTimeInSeconds - second.scheduledTimeInSeconds)
    .map(meal => ({
      key: meal.id,
      typeId: mealTypeOptions.find(option => normalizeName(option.name) === normalizeName(meal.name))?.id,
      name: meal.name,
      time: formatClockFromSeconds(meal.scheduledTimeInSeconds),
      foods: meal.foods.map(food => ({
        foodId: food.foodId,
        name: food.name,
        grams: food.amountInGrams,
        caloriesPer100g: food.amountInGrams > 0 ? (food.calories * GRAMS_REFERENCE) / food.amountInGrams : 0,
      })),
    }))
}
