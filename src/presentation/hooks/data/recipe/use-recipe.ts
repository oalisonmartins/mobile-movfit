import { useQuery } from "@tanstack/react-query"
import { GetRecipeService } from "@/infrastructure/http/services/recipe/get-recipe-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useRecipe = (recipeId: string) =>
  useQuery({
    queryKey: keys.recipes.detail(recipeId),
    enabled: recipeId.length > 0,
    queryFn: () => new GetRecipeService().execute(recipeId),
  })
