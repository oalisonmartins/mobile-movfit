import type { HydrationProgress } from "@/domain/types/hydration-progress"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetHydrationProgressService {
  async execute(date: string): Promise<HydrationProgress> {
    try {
      const { data } = await protectedApi.get<HydrationProgress>(
        "/hydration-logs/me/progress",
        { params: { date } },
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }
}
