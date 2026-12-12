import { useMutation } from "@tanstack/react-query"
import { DeleteDietService } from "@/infrastructure/http/services/diet/delete-diet-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { invalidate } from "@/infrastructure/lib/query/optimistic/diet"

export const useDeleteDiet = () =>
  useMutation({
    mutationFn: (input: string) => new DeleteDietService().execute(input),
    onSuccess: (_data, dietId) => {
      queryClient.removeQueries({ queryKey: keys.diets.detail(dietId) })
      invalidate()
    },
  })
