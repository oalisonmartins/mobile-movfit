import type { RecipesResult } from "@/domain/types/recipe"
import { queryClient } from "../client"
import { keys } from "../keys"
import type { Snapshot } from "./types"

export const invalidate = () =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.recipes.all() }),
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
  ])

export const removeFromLists = (recipeId: string): Snapshot =>
  [false, true].map(isArchived => {
    const key = keys.recipes.list(isArchived)
    const previous = queryClient.getQueryData<RecipesResult>(key)

    if (previous) {
      queryClient.setQueryData<RecipesResult>(key, {
        ...previous,
        recipes: previous.recipes.filter(recipe => recipe.id !== recipeId),
      })
    }

    return [key, previous]
  })
