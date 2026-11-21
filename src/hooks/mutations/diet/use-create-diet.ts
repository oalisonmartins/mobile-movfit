import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/diet"
import { dietService } from "@/services/diet-service"

export const useCreateDiet = () =>
  useMutation({
    mutationFn: dietService.create,
    onSuccess: invalidate,
  })
