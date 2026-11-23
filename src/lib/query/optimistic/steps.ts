import { queryClient } from "../client"
import { keys } from "../keys"

export const invalidateAfterStepsChange = () =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
