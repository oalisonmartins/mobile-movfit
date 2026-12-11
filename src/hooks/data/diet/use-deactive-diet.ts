import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, markInactive } from "@/lib/query/optimistic/diet"
import { rollback } from "@/lib/query/optimistic/rollback"
import { dietService } from "@/services/diet-service"

export const useDeactivateDiet = () =>
  useMutation({
    mutationFn: dietService.deactivate,
    onMutate: async (_id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markInactive()
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
