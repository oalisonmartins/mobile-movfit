import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, removeFromLists } from "@/lib/query/optimistic/recipe"
import { rollback } from "@/lib/query/optimistic/rollback"
import { recipeService } from "@/services/recipe-service"

export const useUnarchiveRecipe = () =>
  useMutation({
    mutationFn: recipeService.unarchive,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.recipes.all() })
      return removeFromLists(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
