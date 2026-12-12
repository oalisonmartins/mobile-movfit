import type { DailyStepCount } from "@/domain/types/step-count"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class SyncStepCountsService {
  async execute(days: DailyStepCount[]): Promise<void> {
    try {
      await protectedApi.put<void>("/step-counts/me", { days })
    } catch (error) {
      throw toApiError(error)
    }
  }
}
