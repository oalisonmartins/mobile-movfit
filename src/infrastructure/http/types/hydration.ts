import type {
  HydrationEntry,
  HydrationLogWithEntries,
} from "@/shared/contracts/hydration"

export interface HydrationLogsResponse {
  hydrationLogs: HydrationLogWithEntries[]
}

export interface HydrationEntryResponse {
  hydrationEntry: HydrationEntry
}
