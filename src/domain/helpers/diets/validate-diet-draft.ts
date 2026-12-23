import {
  MIN_MEAL_NAME_LENGTH,
  MIN_RECIPE_NAME_LENGTH,
} from "@/domain/constants/diets/draft-diet"
import { isValidClock } from "@/shared/helpers/dates/is-valid-clock"
import type { DraftMeal } from "@/shared/types/draft-diet"

export function validateDietDraft(meals: DraftMeal[]) {
  const errors: Record<string, string> = {}
  const times = meals.map(meal => {
    return meal.time
  })

  if (!meals.length) {
    errors.meals = "Adicione ao menos uma refeição"
  }

  for (const meal of meals) {
    if (meal.name.trim().length < MIN_MEAL_NAME_LENGTH) {
      errors[`${meal.key}.name`] = "Nome com ao menos 3 caracteres"
    }

    if (!isValidClock(meal.time)) {
      errors[`${meal.key}.time`] = "Horário inválido"
    } else if (times.indexOf(meal.time) !== times.lastIndexOf(meal.time)) {
      errors[`${meal.key}.time`] = "Horário repetido"
    }

    if (!meal.foods.length && !meal.recipes.length) {
      errors[`${meal.key}.foods`] =
        "Adicione ao menos um alimento ou uma receita"
    }

    const recipeNames = meal.recipes.map(recipe => {
      return recipe.name.trim().toLocaleLowerCase()
    })

    for (const recipe of meal.recipes) {
      if (recipe.recipeId) {
        continue
      }

      const recipeName = recipe.name.trim().toLocaleLowerCase()

      if (recipe.name.trim().length < MIN_RECIPE_NAME_LENGTH) {
        errors[`${recipe.key}.name`] = "Nome com ao menos 3 caracteres"
      } else if (
        recipeNames.indexOf(recipeName) !== recipeNames.lastIndexOf(recipeName)
      ) {
        errors[`${recipe.key}.name`] = "Receita repetida nesta refeição"
      }

      if (!recipe.ingredients.length) {
        errors[`${recipe.key}.ingredients`] = "Adicione ao menos um ingrediente"
      }
    }
  }

  return errors
}
