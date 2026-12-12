import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { DietPortionsInput } from "@/domain/types/diet-portion-plan"
import { PreviewDietPortionsService } from "@/infrastructure/http/services/diet/preview-diet-portions-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useDietPortionsPreview = (
  input: DietPortionsInput,
  enabled: boolean,
) => {
  const requestKey = JSON.stringify(input)

  return useQuery({
    queryKey: keys.diets.portions(requestKey),
    queryFn: ({ signal }) =>
      new PreviewDietPortionsService().execute({ portions: input, signal }),
    enabled,
    placeholderData: keepPreviousData,
    retry: false,
  })
}
