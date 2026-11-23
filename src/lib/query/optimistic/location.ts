import { queryClient } from "../client"
import { keys } from "../keys"

export const invalidateAfterLocationChange = () =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
    queryClient.invalidateQueries({ queryKey: keys.hydrations.all() }),
  ])
