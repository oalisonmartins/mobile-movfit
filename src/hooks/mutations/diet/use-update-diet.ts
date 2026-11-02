import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import type { Diet } from "@/types/diet"
import type { DietInput } from "@/types/diet-input"
import { toApiError } from "@/utils/to-api-error"

interface UpdateDietInput {
  dietId: string
  diet: DietInput
}

interface ApiResponse {
  diet: Diet
}

export const useUpdateDiet = () => {
  return useMutation({
    mutationFn: async ({ dietId, diet }: UpdateDietInput) => {
      try {
        // TODO: endpoint PUT /diets/:id ainda não existe no backend (substitui refeições e alimentos da dieta)
        const { data } = await protectedApi.put<ApiResponse>(`/diets/${dietId}`, diet)

        return data.diet
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
