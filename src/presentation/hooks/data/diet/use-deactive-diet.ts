import { useMutation } from "@tanstack/react-query"
import { DeactivateDietService } from "@/infrastructure/http/services/diet/deactivate-diet-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  invalidate,
  markInactive,
} from "@/infrastructure/lib/query/optimistic/diet"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useDeactivateDiet = () =>
  useMutation({
    mutationFn: (input: string) => new DeactivateDietService().execute(input),
    onMutate: async (_id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markInactive()
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
