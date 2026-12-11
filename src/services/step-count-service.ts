import { protectedApi } from "@/lib/axios/protected-api"
import type { DailyStepCount } from "@/types/step-count"
import { toApiError } from "@/utils/api/to-api-error"

export const stepCountService = {
  sync: async (days: DailyStepCount[]) => {
    try {
      await protectedApi.put<void>("/step-counts/me", { days })
    } catch (error) {
      throw toApiError(error)
    }
  },
  removeAll: async () => {
    try {
      await protectedApi.delete<void>("/step-counts/me")
    } catch (error) {
      throw toApiError(error)
    }
  },
}
