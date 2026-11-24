import { UnitSystem } from "@/enums/profile"
import { DietMeal } from "@/types/diet"
import { MealTypeOption } from "@/types/meal-type"

export type CreateMealDraftsFromDietInput = {
  meals: DietMeal[]
  mealTypeOptions: MealTypeOption[]
  unitSystem: UnitSystem
}
