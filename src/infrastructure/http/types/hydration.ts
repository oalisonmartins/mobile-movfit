import type { HydrationEntry } from "@/domain/types/hydration-entry"
import type { HydrationLogWithEntries } from "@/domain/types/hydration-log"

export interface HydrationLogsResponse {
  hydrationLogs: HydrationLogWithEntries[]
}

export interface HydrationEntryResponse {
  hydrationEntry: HydrationEntry
}

export interface CreateHydrationEntryInput {
  amount: number
  consumedAt?: string
}

export interface GetHydrationLogsInput {
  from: string
  to: string
}

export interface UpdateHydrationEntryInput {
  hydrationEntryId: string
  hydrationLogId: string
  amount: number
}
