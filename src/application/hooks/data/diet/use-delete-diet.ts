import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { invalidate } from "@/application/lib/query/optimistic/diet"

export function useDeleteDiet() {
  return useMutation({
    mutationFn: (input: string) => {
      return dietController.deleteDiet(input)
    },
    onSuccess: (_data, dietId) => {
      queryClient.removeQueries({ queryKey: keys.diets.detail(dietId) })
      invalidate()
    },
  })
}
