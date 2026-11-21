import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/weight"
import { weightService } from "@/services/weight-service"

export const useRegisterWeight = () => {
  return useMutation({
    mutationFn: weightService.register,
    onSuccess: invalidate,
  })
}
