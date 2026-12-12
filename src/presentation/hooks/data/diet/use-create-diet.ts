import { useMutation } from "@tanstack/react-query"
import type { DietInput } from "@/domain/types/diet-input"
import { CreateDietService } from "@/infrastructure/http/services/diet/create-diet-service"
import { invalidate } from "@/infrastructure/lib/query/optimistic/diet"

export const useCreateDiet = () =>
  useMutation({
    mutationFn: (input: DietInput) => new CreateDietService().execute(input),
    onSuccess: invalidate,
  })
