import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"
import type { DietPortionsInput } from "@/shared/contracts/diet"

export function useGetDietPortionsPreview(
  input: DietPortionsInput,
  enabled: boolean,
) {
  const requestKey = JSON.stringify(input)

  return useQuery({
    queryKey: keys.diets.portions(requestKey),
    queryFn: ({ signal }) => {
      return dietController.previewDietPortions({
        portions: input,
        signal,
      })
    },
    enabled,
    placeholderData: keepPreviousData,
    retry: false,
  })
}
