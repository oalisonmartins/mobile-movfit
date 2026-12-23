import { useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetDiet(dietId: string) {
  return useQuery({
    queryKey: keys.diets.detail(dietId),
    enabled: dietId.length > 0,
    queryFn: () => {
      return dietController.getDiet(dietId)
    },
  })
}
