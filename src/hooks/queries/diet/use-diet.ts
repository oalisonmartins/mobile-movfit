import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { ActiveDiet } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diet: ActiveDiet
}

export const useDiet = (dietId: string) => {
  return useQuery({
    queryKey: keys.diets.detail(dietId),
    enabled: dietId.length > 0,
    queryFn: async () => {
      try {
        // TODO: endpoint GET /diets/:id (com refeições e alimentos) ainda não existe no backend
        const {
          data: { diet },
        } = await protectedApi.get<ApiResponse>(`/diets/${dietId}`)

        return diet
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
