import { useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetDiets() {
  return useQuery({
    queryKey: keys.diets.list(),
    queryFn: () => {
      return dietController.getDiets()
    },
  })
}
