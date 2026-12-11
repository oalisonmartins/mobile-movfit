import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"
import type { DietPortionsInput } from "@/types/diet-portion-plan"

export const useDietPortionsPreview = (
  input: DietPortionsInput,
  enabled: boolean,
) => {
  const requestKey = JSON.stringify(input)

  return useQuery({
    queryKey: keys.diets.portions(requestKey),
    queryFn: ({ signal }) => dietService.previewPortions(input, signal),
    enabled,
    placeholderData: keepPreviousData,
    retry: false,
  })
}
