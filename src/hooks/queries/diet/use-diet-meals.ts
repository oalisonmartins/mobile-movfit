import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { DietMeal } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  meals: DietMeal[]
}

/** As refeições da dieta vêm em uma requisição própria: as respostas de dieta só trazem os totais. */
export const useDietMeals = (dietId: string) => {
  return useQuery({
    queryKey: keys.diets.meals(dietId),
    enabled: dietId.length > 0,
    queryFn: async () => {
      try {
        const {
          data: { meals },
        } = await protectedApi.get<ApiResponse>(`/diets/me/${dietId}/meals`)

        return meals
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
