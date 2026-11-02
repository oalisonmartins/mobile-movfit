import type { MealDraft } from "@/types/diet-draft"
import { isValidClock } from "@/utils/dates/is-valid-clock"

const MIN_MEAL_NAME_LENGTH = 3

export const validateDietDraft = (meals: MealDraft[]) => {
  const errors: Record<string, string> = {}
  const times = meals.map(meal => meal.time)

  if (!meals.length) errors.meals = "Adicione ao menos uma refeição"

  for (const meal of meals) {
    if (meal.name.trim().length < MIN_MEAL_NAME_LENGTH) errors[`${meal.key}.name`] = "Nome com ao menos 3 caracteres"
    if (!isValidClock(meal.time)) errors[`${meal.key}.time`] = "Horário inválido"
    else if (times.indexOf(meal.time) !== times.lastIndexOf(meal.time)) errors[`${meal.key}.time`] = "Horário repetido"
    if (!meal.foods.length) errors[`${meal.key}.foods`] = "Adicione ao menos um alimento"
  }

  return errors
}
