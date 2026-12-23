import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"

export function invalidate() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.weights.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
    queryClient.invalidateQueries({ queryKey: keys.hydrations.all() }),
  ])
}
