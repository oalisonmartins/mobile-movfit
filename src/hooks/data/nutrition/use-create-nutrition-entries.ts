import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { nutritionService } from "@/services/nutrition-service"

export const useCreateNutritionEntries = () =>
  useMutation({
    mutationFn: nutritionService.createEntries,
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  })
