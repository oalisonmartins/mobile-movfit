import { queryClient } from "../client"
import { Snapshot } from "./types"

export const rollback = (snapshot: Snapshot | undefined) => {
  for (const [key, data] of snapshot ?? []) {
    queryClient.setQueryData(key, data)
  }
}
