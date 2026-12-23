import { useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetActiveDiet() {
  return useQuery({
    queryKey: keys.diets.active(),
    queryFn: () => {
      return dietController.getActiveDiet()
    },
  })
}
