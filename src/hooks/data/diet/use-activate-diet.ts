import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/diet"
import { dietService } from "@/services/diet-service"

export const useActivateDiet = () =>
  useMutation({
    mutationFn: dietService.activate,
    onSuccess: invalidate,
  })
