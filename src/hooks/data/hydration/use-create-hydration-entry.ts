import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, patchProgress } from "@/lib/query/optimistic/hydration"
import { rollback } from "@/lib/query/optimistic/rollback"
import { hydrationService } from "@/services/hydration-service"

interface Input {
  amount: number
}

export const useCreateHydrationEntry = () => {
  return useMutation({
    mutationFn: ({ amount }: Input) => hydrationService.createEntry({ amount }),
    onMutate: async ({ amount }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      return patchProgress(amount)
    },
    onError: (_error, _input, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
}
