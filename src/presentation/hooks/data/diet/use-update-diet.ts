import { useMutation } from "@tanstack/react-query"
import { UpdateDietService } from "@/infrastructure/http/services/diet/update-diet-service"
import type { UpdateDietInput } from "@/infrastructure/http/types/diet"
import { invalidate } from "@/infrastructure/lib/query/optimistic/diet"

export const useUpdateDiet = () =>
  useMutation({
    mutationFn: (input: UpdateDietInput) =>
      new UpdateDietService().execute(input),
    onSuccess: invalidate,
  })
