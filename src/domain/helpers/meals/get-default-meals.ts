import {
  DEFAULT_MEALS_PER_DAY,
  MAX_MEALS_PER_DAY,
  MEAL_TEMPLATES,
  MIN_MEALS_PER_DAY,
} from "@/domain/constants/meals"
import { clamp } from "@/shared/helpers/numbers/clamp"

export function getDefaultMeals(mealsPerDay: number) {
  const templateKey = clamp(mealsPerDay, MIN_MEALS_PER_DAY, MAX_MEALS_PER_DAY)

  return MEAL_TEMPLATES[templateKey] ?? MEAL_TEMPLATES[DEFAULT_MEALS_PER_DAY]
}
