import { queryClient } from "../client"
import { keys } from "../keys"

export const invalidate = () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.workouts.all() }),
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
  ])
}
