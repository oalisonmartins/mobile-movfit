import type { AxiosInstance } from "axios"
import { fetchAllPages } from "@/infrastructure/helpers/api/fetch-all-pages"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import { parseDiet } from "@/infrastructure/helpers/diets/parse-diet"
import { parseDietSummary } from "@/infrastructure/helpers/diets/parse-diet-summary"
import type {
  ActiveDietResponse,
  DietMealsResponse,
  DietPreferenceResponse,
  DietResponse,
  DietSummariesResponse,
} from "@/infrastructure/http/types/diet"
import type {
  Diet,
  DietInput,
  DietMeal,
  DietPortionPlan,
  DietPreference,
  DietSummary,
  UpdateDietPreferenceInput,
} from "@/shared/contracts/diet"
import type {
  PreviewDietPortionsInput,
  UpdateDietInput,
} from "@/shared/contracts/inputs/diet"
import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"

export class HttpDietRepository implements DietRepository {
  constructor(private readonly api: AxiosInstance) {}

  async activateDiet(dietId: string): Promise<void> {
    try {
      await this.api.patch<void>(`/diets/me/${dietId}/activate`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async createDiet(input: DietInput): Promise<Diet> {
    try {
      const {
        data: { diet },
      } = await this.api.post<DietResponse>("/diets", input)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async deactivateDiet(dietId: string): Promise<void> {
    try {
      await this.api.patch<void>(`/diets/me/${dietId}/deactivate`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async deleteDiet(dietId: string): Promise<void> {
    try {
      await this.api.delete<void>(`/diets/me/${dietId}`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getActiveDiet(): Promise<Diet | null> {
    try {
      const {
        data: { diet },
      } = await this.api.get<ActiveDietResponse>("/diets/me/active")

      return diet ? parseDiet(diet) : null
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getDietMeals(dietId: string): Promise<DietMeal[]> {
    try {
      const {
        data: { meals },
      } = await this.api.get<DietMealsResponse>(`/diets/me/${dietId}/meals`)

      return meals
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getDietPreference(): Promise<DietPreference> {
    try {
      const {
        data: { dietPreference },
      } = await this.api.get<DietPreferenceResponse>("/diet-preferences/me")

      return dietPreference
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getDiet(dietId: string): Promise<Diet> {
    try {
      const {
        data: { diet },
      } = await this.api.get<DietResponse>(`/diets/me/${dietId}`)

      return parseDiet(diet)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getDiets(): Promise<DietSummary[]> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await this.api.get<DietSummariesResponse>(
          "/diets/me",
          { params },
        )

        return data
      })

      return pages
        .flatMap(page => {
          return page.diets
        })
        .map(parseDietSummary)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async previewDietPortions({
    portions,
    signal,
  }: PreviewDietPortionsInput): Promise<DietPortionPlan> {
    try {
      const { data } = await this.api.post<{
        dietPortions: DietPortionPlan
      }>("/diets/me/portions", portions, { signal })

      return data.dietPortions
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateDietPreference(input: UpdateDietPreferenceInput): Promise<void> {
    try {
      await this.api.patch<void>("/diet-preferences/me", input)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateDiet({ dietId, diet }: UpdateDietInput): Promise<Diet> {
    try {
      const { data } = await this.api.patch<DietResponse>(
        `/diets/me/${dietId}`,
        diet,
      )

      return parseDiet(data.diet)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
