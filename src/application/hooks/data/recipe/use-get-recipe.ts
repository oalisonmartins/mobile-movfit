import { useQuery } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetRecipe(recipeId: string) {
  return useQuery({
    queryKey: keys.recipes.detail(recipeId),
    enabled: recipeId.length > 0,
    queryFn: () => {
      return recipeController.getRecipe(recipeId)
    },
  })
}
