import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { DietPreference } from "@/types/diet"

interface ApiResponse {
  dietPreference: DietPreference
}

export const useDietPreference = () => {
  return useQuery({
    queryKey: keys.diets.preference(),
    queryFn: async () => {
      try {
        const {
          data: { dietPreference },
        } = await protectedApi.get<ApiResponse>("/diet-preferences/me")

        return dietPreference
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
