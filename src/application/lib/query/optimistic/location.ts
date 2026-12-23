import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"

export function invalidateAfterLocationChange() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
    queryClient.invalidateQueries({ queryKey: keys.hydrations.all() }),
  ])
}
