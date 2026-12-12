import { useMutation } from "@tanstack/react-query"
import { DeleteRecipeService } from "@/infrastructure/http/services/recipe/delete-recipe-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  invalidate,
  removeFromLists,
} from "@/infrastructure/lib/query/optimistic/recipe"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useDeleteRecipe = () =>
  useMutation({
    mutationFn: (input: string) => new DeleteRecipeService().execute(input),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.recipes.all() })
      return removeFromLists(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
