import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { SuggestedMuscles } from "@/types/body-measurement"
import { toApiError } from "@/utils/to-api-error"

export const useSuggestedMuscles = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.suggested(),
    queryFn: async () => {
      try {
        const {
          data: { suggestedMuscles },
        } = await protectedApi.get<SuggestedMuscles>(
          "/body-measurements/me/suggested-muscles",
        )

        return suggestedMuscles
      } catch (err) {
        throw toApiError(err)
      }
    },
    staleTime: Number.POSITIVE_INFINITY,
  })
}
