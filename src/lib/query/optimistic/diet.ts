import { queryClient } from "../client"
import { keys } from "../keys"

export const invalidate = () => {
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}
