import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { recipeService } from "@/services/recipe-service"

export const useRecipes = (isArchived = false) =>
  useQuery({
    queryKey: keys.recipes.list(isArchived),
    queryFn: () => recipeService.getAll(isArchived),
  })
