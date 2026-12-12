import { useMutation } from "@tanstack/react-query"
import { RegisterWeightService } from "@/infrastructure/http/services/weight/register-weight-service"
import type { RegisterWeightInput } from "@/infrastructure/http/types/weight"
import { invalidate } from "@/infrastructure/lib/query/optimistic/weight"

export const useRegisterWeight = () => {
  return useMutation({
    mutationFn: (input: RegisterWeightInput) =>
      new RegisterWeightService().execute(input),
    onSuccess: invalidate,
  })
}
