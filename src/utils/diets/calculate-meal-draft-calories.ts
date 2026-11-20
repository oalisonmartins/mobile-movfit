import type {
  MealDraft,
  MealFoodDraft,
  MealRecipeDraft,
} from "@/types/diet-draft"

export const calculateFoodDraftCalories = (food: MealFoodDraft) =>
  (food.caloriesPer100g * food.grams) / 100

export const calculateRecipeDraftCalories = (recipe: MealRecipeDraft) =>
  recipe.ingredients.reduce(
    (total, ingredient) => total + calculateFoodDraftCalories(ingredient),
    0,
  )

export const calculateMealDraftCalories = (meal: MealDraft) =>
  meal.foods.reduce(
    (total, food) => total + calculateFoodDraftCalories(food),
    0,
  ) +
  meal.recipes.reduce(
    (total, recipe) => total + calculateRecipeDraftCalories(recipe),
    0,
  )
