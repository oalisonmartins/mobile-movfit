import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  HydrationEntryResponse,
  HydrationLogsResponse,
} from "@/infrastructure/http/types/hydration"
import type {
  HydrationEntry,
  HydrationLogWithEntries,
  HydrationProgress,
} from "@/shared/contracts/hydration"
import type {
  CreateHydrationEntryInput,
  GetHydrationLogsInput,
  UpdateHydrationEntryInput,
} from "@/shared/contracts/inputs/hydration"
import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"

export class HttpHydrationRepository implements HydrationRepository {
  constructor(private readonly api: AxiosInstance) {}

  async createHydrationEntry({
    amount,
    consumedAt,
  }: CreateHydrationEntryInput): Promise<HydrationEntry> {
    try {
      const {
        data: { hydrationEntry },
      } = await this.api.post<HydrationEntryResponse>("/hydration-entries", {
        amount,
        consumedAt,
      })

      return hydrationEntry
    } catch (error) {
      throw toApiError(error)
    }
  }

  async deleteHydrationEntry({
    id,
    hydrationLogId,
  }: HydrationEntry): Promise<void> {
    try {
      await this.api.delete<void>(
        `/hydration-logs/me/${hydrationLogId}/entries/${id}`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getHydrationLogs({
    from,
    to,
  }: GetHydrationLogsInput): Promise<HydrationLogWithEntries[]> {
    try {
      const {
        data: { hydrationLogs },
      } = await this.api.get<HydrationLogsResponse>("/hydration-logs/me", {
        params: { from, to },
      })

      return hydrationLogs
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getHydrationProgress(date: string): Promise<HydrationProgress> {
    try {
      const { data } = await this.api.get<HydrationProgress>(
        "/hydration-logs/me/progress",
        { params: { date } },
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateHydrationEntry({
    hydrationEntryId,
    hydrationLogId,
    amount,
  }: UpdateHydrationEntryInput): Promise<void> {
    try {
      await this.api.patch<void>(
        `/hydration-logs/me/${hydrationLogId}/entries/${hydrationEntryId}`,
        { amount },
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
