import { useMutation } from "@tanstack/react-query"
import { CreateNutritionEntryService } from "@/infrastructure/http/services/nutrition/create-nutrition-entry-service"
import type { CreateNutritionEntryInput } from "@/infrastructure/http/types/nutrition"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"

export const useCreateNutritionEntry = () =>
  useMutation({
    mutationFn: (input: CreateNutritionEntryInput) =>
      new CreateNutritionEntryService().execute(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  })
