import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { Diet, SerializedDiet } from "@/types/diet"
import { parseDiet } from "@/utils/diets/parse-diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diets: SerializedDiet[]
}

export const useActiveDiet = () => {
  return useQuery({
    queryKey: keys.diets.active(),
    queryFn: async (): Promise<Diet | null> => {
      try {
        const {
          data: { diets },
        } = await protectedApi.get<ApiResponse>("/diets/me/active")

        const [activeDiet] = diets

        return activeDiet ? parseDiet(activeDiet) : null
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
