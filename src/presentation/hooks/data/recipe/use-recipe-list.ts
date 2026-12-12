import { useQuery } from "@tanstack/react-query"
import { GetRecipesService } from "@/infrastructure/http/services/recipe/get-recipes-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useRecipeList = (isArchived = false) =>
  useQuery({
    queryKey: keys.recipes.list(isArchived),
    queryFn: () => new GetRecipesService().execute(isArchived),
  })
