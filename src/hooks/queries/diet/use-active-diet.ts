import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { ActiveDiet } from "@/types/diet"

interface ApiResponse {
  diet: ActiveDiet
}

export const useActiveDiet = () => {
  return useQuery({
    queryKey: keys.diets.active(),
    queryFn: async () => {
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
