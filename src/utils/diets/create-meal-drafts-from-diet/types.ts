import { UnitSystem } from "@/domain/enums/profile"
import { DietMeal } from "@/domain/types/diet"
import { MealTypeOption } from "@/domain/types/meal-type"

export type CreateMealDraftsFromDietInput = {
  meals: DietMeal[]
  mealTypeOptions: MealTypeOption[]
  unitSystem: UnitSystem
}
