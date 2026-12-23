import { queryClient } from "@/application/lib/query/client"
import { Snapshot } from "./types"

export function rollback(snapshot: Snapshot | undefined) {
  for (const [key, data] of snapshot ?? []) {
    queryClient.setQueryData(key, data)
  }
}
