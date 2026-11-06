import type { DietMeal } from "@/types/diet"
import type { MealDraft } from "@/types/diet-draft"
import type { MealTypeOption } from "@/types/meal-type"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"

const GRAMS_REFERENCE = 100

interface CreateMealDraftsFromDietParams {
  meals: DietMeal[]
  mealTypeOptions: MealTypeOption[]
}

const normalizeName = (name: string) => name.trim().toLocaleLowerCase()

export const createMealDraftsFromDiet = ({ meals, mealTypeOptions }: CreateMealDraftsFromDietParams): MealDraft[] => {
  return meals
    .slice()
    .sort((first, second) => first.scheduledTimeInSeconds - second.scheduledTimeInSeconds)
    .map(meal => ({
      key: meal.id,
      typeId: mealTypeOptions.find(option => normalizeName(option.name) === normalizeName(meal.name))?.id,
      name: meal.name,
      time: formatClockFromSeconds(meal.scheduledTimeInSeconds),
      // Receitas já salvas são reenviadas por `recipeId`, então os ingredientes não precisam ser carregados.
      recipes: meal.recipes.map(recipe => ({
        key: recipe.recipeId,
        recipeId: recipe.recipeId,
        name: recipe.name,
        ingredients: [],
      })),
      foods: meal.foods.map(food => ({
        foodId: food.foodId,
        name: food.name,
        grams: food.amountInGrams,
        caloriesPer100g: food.amountInGrams > 0 ? (food.calories * GRAMS_REFERENCE) / food.amountInGrams : 0,
      })),
    }))
}
