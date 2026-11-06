import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { Diet } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diets: Diet[]
}

export const useActiveDiet = () => {
  return useQuery({
    queryKey: keys.diets.active(),
    queryFn: async (): Promise<Diet | null> => {
      try {
        const {
          data: { diets },
        } = await protectedApi.get<ApiResponse>("/diets/me/active")

        return diets[0] ?? null
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
