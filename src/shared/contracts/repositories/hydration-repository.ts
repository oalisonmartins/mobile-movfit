import type {
  CreateHydrationEntryInput,
  GetHydrationLogsInput,
  UpdateHydrationEntryInput,
} from "@/shared/contracts/inputs/hydration"
import type { HydrationEntry } from "@/shared/types/hydration-entry"
import type { HydrationLogWithEntries } from "@/shared/types/hydration-log"
import type { HydrationProgress } from "@/shared/types/hydration-progress"

export interface HydrationRepository {
  createHydrationEntry(
    input: CreateHydrationEntryInput,
  ): Promise<HydrationEntry>
  deleteHydrationEntry(input: HydrationEntry): Promise<void>
  getHydrationLogs(
    input: GetHydrationLogsInput,
  ): Promise<HydrationLogWithEntries[]>
  getHydrationProgress(date: string): Promise<HydrationProgress>
  updateHydrationEntry(input: UpdateHydrationEntryInput): Promise<void>
}
