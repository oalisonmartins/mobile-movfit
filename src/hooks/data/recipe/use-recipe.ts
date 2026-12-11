import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { recipeService } from "@/services/recipe-service"

export const useRecipe = (recipeId: string) =>
  useQuery({
    queryKey: keys.recipes.detail(recipeId),
    enabled: recipeId.length > 0,
    queryFn: () => recipeService.getById(recipeId),
  })
