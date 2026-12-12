import { useMutation } from "@tanstack/react-query"
import { UnarchiveRecipeService } from "@/infrastructure/http/services/recipe/unarchive-recipe-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  invalidate,
  removeFromLists,
} from "@/infrastructure/lib/query/optimistic/recipe"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useUnarchiveRecipe = () =>
  useMutation({
    mutationFn: (input: string) => new UnarchiveRecipeService().execute(input),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.recipes.all() })
      return removeFromLists(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
