import type { RecipesResult } from "@/domain/types/recipe"
import type { RecipePageResponse } from "@/infrastructure/http/types/recipe"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { fetchAllPages } from "@/utils/api/fetch-all-pages"
import { toApiError } from "@/utils/api/to-api-error"

export class GetRecipesService {
  async execute(isArchived = false): Promise<RecipesResult> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await protectedApi.get<RecipePageResponse>(
          "/recipes/me",
          {
            params: isArchived ? { ...params, isArchived } : params,
          },
        )

        return data
      })

      return {
        unitSystem: pages[0].unitSystem,
        recipes: pages.flatMap(page => page.recipes),
      }
    } catch (error) {
      throw toApiError(error)
    }
  }
}
