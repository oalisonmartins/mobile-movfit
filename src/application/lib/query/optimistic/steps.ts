import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"

export function invalidateAfterStepsChange() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}
