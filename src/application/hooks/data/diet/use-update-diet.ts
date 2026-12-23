import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { invalidate } from "@/application/lib/query/optimistic/diet"
import type { UpdateDietInput } from "@/shared/contracts/inputs/diet"

export function useUpdateDiet() {
  return useMutation({
    mutationFn: (input: UpdateDietInput) => {
      return dietController.updateDiet(input)
    },
    onSuccess: invalidate,
  })
}
