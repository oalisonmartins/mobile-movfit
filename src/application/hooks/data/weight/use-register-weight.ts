import { useMutation } from "@tanstack/react-query"
import { weightController } from "@/application/controllers/weight-controller"
import { invalidate } from "@/application/lib/query/optimistic/weight"
import type { RegisterWeightInput } from "@/shared/contracts/inputs/weight"

export function useRegisterWeight() {
  return useMutation({
    mutationFn: (input: RegisterWeightInput) => {
      return weightController.registerWeight(input)
    },
    onSuccess: invalidate,
  })
}
