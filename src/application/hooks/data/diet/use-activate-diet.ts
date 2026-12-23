import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { invalidate, markActive } from "@/application/lib/query/optimistic/diet"
import { rollback } from "@/application/lib/query/optimistic/rollback"

export function useActivateDiet() {
  return useMutation({
    mutationFn: (input: string) => {
      return dietController.activateDiet(input)
    },
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: keys.diets.all() })
      return markActive(id)
    },
    onError: (_error, _id, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidate,
  })
}
