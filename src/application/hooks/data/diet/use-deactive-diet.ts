import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  invalidate,
  markInactive,
} from "@/application/lib/query/optimistic/diet"
import { rollback } from "@/application/lib/query/optimistic/rollback"

export function useDeactivateDiet() {
  return useMutation({
    mutationFn: (input: string) => {
      return dietController.deactivateDiet(input)
    },
    onMutate: async (_id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markInactive()
    },
    onError: (_error, _id, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidate,
  })
}
