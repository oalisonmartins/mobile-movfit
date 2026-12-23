import { useMutation } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  invalidate,
  removeFromLists,
} from "@/application/lib/query/optimistic/recipe"
import { rollback } from "@/application/lib/query/optimistic/rollback"

export function useUnarchiveRecipe() {
  return useMutation({
    mutationFn: (input: string) => {
      return recipeController.unarchiveRecipe(input)
    },
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.recipes.all() })
      return removeFromLists(id)
    },
    onError: (_error, _id, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidate,
  })
}
