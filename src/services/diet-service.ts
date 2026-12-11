import { protectedApi } from "@/lib/axios/protected-api"
import type {
  Diet,
  DietMeal,
  DietPreference,
  SerializedDiet,
  SerializedDietSummary,
} from "@/types/diet"
import type { DietInput } from "@/types/diet-input"
import type {
  DietPortionPlan,
  DietPortionsInput,
} from "@/types/diet-portion-plan"
import type { PaginatedResponse } from "@/types/pagination"
import { fetchAllPages } from "@/utils/api/fetch-all-pages"
import { toApiError } from "@/utils/api/to-api-error"
import { parseDiet } from "@/utils/diets/parse-diet"
import { parseDietSummary } from "@/utils/diets/parse-diet-summary"

interface DietResponse {
  diet: SerializedDiet
}

interface ActiveDietResponse {
  diet: SerializedDiet | null
}

interface DietSummariesResponse extends PaginatedResponse {
  diets: SerializedDietSummary[]
}

interface DietMealsResponse {
  meals: DietMeal[]
}

interface DietPreferenceResponse {
  dietPreference: DietPreference
}

interface UpdateDietInput {
  dietId: string
  diet: DietInput
}

export const dietService = {
  getActive: async (): Promise<Diet | null> => {
    try {
      const {
        data: { diet },
      } = await protectedApi.get<ActiveDietResponse>("/diets/me/active")

      return diet ? parseDiet(diet) : null
    } catch (error) {
      throw toApiError(error)
    }
  },
  getAll: async () => {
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
  },
  getById: async (dietId: string) => {
    try {
      const {
        data: { diet },
      } = await protectedApi.get<DietResponse>(`/diets/me/${dietId}`)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  },
  getMeals: async (dietId: string) => {
    try {
      const {
        data: { meals },
      } = await protectedApi.get<DietMealsResponse>(`/diets/me/${dietId}/meals`)

      return meals
    } catch (error) {
      throw toApiError(error)
    }
  },
  getPreference: async () => {
    try {
      const {
        data: { dietPreference },
      } = await protectedApi.get<DietPreferenceResponse>("/diet-preferences/me")

      return dietPreference
    } catch (error) {
      throw toApiError(error)
    }
  },
  create: async (input: DietInput) => {
    try {
      const {
        data: { diet },
      } = await protectedApi.post<DietResponse>("/diets", input)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  },
  update: async ({ dietId, diet }: UpdateDietInput) => {
    try {
      const { data } = await protectedApi.patch<DietResponse>(
        `/diets/me/${dietId}`,
        diet,
      )

      return parseDiet(data.diet)
    } catch (error) {
      throw toApiError(error)
    }
  },
  activate: async (dietId: string) => {
    try {
      await protectedApi.patch<void>(`/diets/me/${dietId}/activate`)
    } catch (error) {
      throw toApiError(error)
    }
  },
  deactivate: async (dietId: string) => {
    try {
      await protectedApi.patch<void>(`/diets/me/${dietId}/deactivate`)
    } catch (error) {
      throw toApiError(error)
    }
  },
  previewPortions: async (input: DietPortionsInput, signal?: AbortSignal) => {
    try {
      const { data } = await protectedApi.post<DietPortionPlan>(
        "/diets/portions",
        input,
        { signal },
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
}
