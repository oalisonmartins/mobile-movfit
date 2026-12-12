import { useMutation } from "@tanstack/react-query"
import { ActivateDietService } from "@/infrastructure/http/services/diet/activate-diet-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  invalidate,
  markActive,
} from "@/infrastructure/lib/query/optimistic/diet"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useActivateDiet = () =>
  useMutation({
    mutationFn: (input: string) => new ActivateDietService().execute(input),
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markActive(id)
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
