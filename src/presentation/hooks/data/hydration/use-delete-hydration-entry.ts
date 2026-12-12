import { useMutation } from "@tanstack/react-query"
import type { HydrationEntry } from "@/domain/types/hydration-entry"
import { DeleteHydrationEntryService } from "@/infrastructure/http/services/hydration/delete-hydration-entry-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
} from "@/infrastructure/lib/query/optimistic/hydration"

interface Input {
  hydrationEntry: HydrationEntry
}

export const useDeleteHydrationEntry = () => {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: ({ hydrationEntry }: Input) =>
      new DeleteHydrationEntryService().execute(hydrationEntry),
    onMutate: async ({ hydrationEntry }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      removeEntry(hydrationEntry)
    },
    onError: (_error, { hydrationEntry }) => insertEntry(hydrationEntry),
    onSettled: invalidate,
  })
}
