import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
} from "@/lib/query/optimistic/hydration"
import { hydrationService } from "@/services/hydration-service"
import type { HydrationEntry } from "@/types/hydration-entry"

interface Input {
  hydrationEntry: HydrationEntry
}

export const useDeleteHydrationEntry = () => {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: ({ hydrationEntry }: Input) =>
      hydrationService.deleteEntry(hydrationEntry),
    onMutate: async ({ hydrationEntry }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      removeEntry(hydrationEntry)
    },
    onError: (_error, { hydrationEntry }) => insertEntry(hydrationEntry),
    onSettled: invalidate,
  })
}
