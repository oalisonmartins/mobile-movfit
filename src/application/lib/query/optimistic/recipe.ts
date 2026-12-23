import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { RecipesResult } from "@/shared/types/recipe"
import type { Snapshot } from "./types"

export function invalidate() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.recipes.all() }),
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
  ])
}

export function removeFromLists(recipeId: string): Snapshot {
  return [false, true].map(isArchived => {
    const key = keys.recipes.list(isArchived)
    const previous = queryClient.getQueryData<RecipesResult>(key)

    if (previous) {
      queryClient.setQueryData<RecipesResult>(key, {
        ...previous,
        recipes: previous.recipes.filter(recipe => {
          return recipe.id !== recipeId
        }),
      })
    }

    return [key, previous]
  })
}
