import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, markActive } from "@/lib/query/optimistic/diet"
import { rollback } from "@/lib/query/optimistic/rollback"
import { dietService } from "@/services/diet-service"

export const useActivateDiet = () =>
  useMutation({
    mutationFn: dietService.activate,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markActive(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
