import { protectedApi } from "@/lib/axios/protected-api"
import type { DailyStepCount } from "@/types/step-count"
import { toApiError } from "@/utils/api/to-api-error"

export const stepCountService = {
  sync: async (days: DailyStepCount[]) => {
    try {
      await protectedApi.put<void>("/me/step-counts", { days })
    } catch (error) {
      throw toApiError(error)
    }
  },
  removeAll: async () => {
    try {
      await protectedApi.delete<void>("/me/step-counts")
    } catch (error) {
      throw toApiError(error)
    }
  },
}
