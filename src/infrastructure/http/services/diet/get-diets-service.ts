import type { DietSummary } from "@/domain/types/diet"
import type { DietSummariesResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { fetchAllPages } from "@/utils/api/fetch-all-pages"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDietSummary } from "@/utils/diets/parse-diet-summary"

export class GetDietsService {
  async execute(): Promise<DietSummary[]> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await protectedApi.get<DietSummariesResponse>(
          "/diets/me",
          { params },
        )

        return data
      })

      return pages.flatMap(page => page.diets).map(parseDietSummary)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
