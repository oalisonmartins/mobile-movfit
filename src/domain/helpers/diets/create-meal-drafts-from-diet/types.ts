import { UnitSystem } from "@/shared/enums/profile"
import { DietMeal } from "@/shared/types/diet"
import { MealTypeOption } from "@/shared/types/meal-type"

export type CreateMealDraftsFromDietInput = {
  meals: DietMeal[]
  mealTypeOptions: MealTypeOption[]
  unitSystem: UnitSystem
}
