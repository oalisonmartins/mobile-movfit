import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { ActiveDiet } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diet: ActiveDiet | null
}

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
        throw toApiError(err)
      }
    },
  })
}
