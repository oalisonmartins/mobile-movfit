import { useQuery } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetRecipeList(isArchived = false) {
  return useQuery({
    queryKey: keys.recipes.list(isArchived),
    queryFn: () => {
      return recipeController.getRecipes(isArchived)
    },
  })
}
