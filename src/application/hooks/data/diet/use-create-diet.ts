import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { invalidate } from "@/application/lib/query/optimistic/diet"
import type { DietInput } from "@/shared/contracts/diet"

export function useCreateDiet() {
  return useMutation({
    mutationFn: (input: DietInput) => {
      return dietController.createDiet(input)
    },
    onSuccess: invalidate,
  })
}
