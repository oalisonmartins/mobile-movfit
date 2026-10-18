import { useQuery } from "@tanstack/react-query"
import { ApiError, toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { ActiveDiet } from "@/types/diet"

interface ApiResponse {
  diet: ActiveDiet
}

const ACTIVE_DIET_NOT_FOUND = "ACTIVE_DIET_NOT_FOUND"

export const useActiveDiet = () => {
  return useQuery({
    queryKey: keys.diets.active(),
    queryFn: async (): Promise<ActiveDiet | null> => {
      try {
        const {
          data: { diet: activeDiet },
        } = await protectedApi.get<ApiResponse>("/diets/me/active")

        return activeDiet
      } catch (err) {
        const apiError = toApiError(err)

        // Não ter dieta ativa é um estado válido (conta nova), não uma falha.
        if (apiError instanceof ApiError && apiError.code === ACTIVE_DIET_NOT_FOUND) {
          return null
        }

        throw apiError
      }
    },
  })
}
