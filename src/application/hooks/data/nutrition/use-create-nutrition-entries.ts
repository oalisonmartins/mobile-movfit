import { useMutation } from "@tanstack/react-query"
import { nutritionController } from "@/application/controllers/nutrition-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { CreateNutritionEntryInput } from "@/shared/contracts/inputs/nutrition"

type DescribePartialLog = (createdCount: number, totalCount: number) => string

export function useCreateNutritionEntries(
  describePartialLog: DescribePartialLog,
) {
  return useMutation({
    mutationFn: (inputs: CreateNutritionEntryInput[]) => {
      return nutritionController.createPendingNutritionEntries(
        inputs,
        describePartialLog,
      )
    },
    onSettled: () => {
      return queryClient.invalidateQueries({ queryKey: keys.nutritions.all() })
    },
  })
}
