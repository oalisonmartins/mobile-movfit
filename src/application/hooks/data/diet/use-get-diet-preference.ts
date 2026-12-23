import { useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetDietPreference() {
  return useQuery({
    queryKey: keys.diets.preference(),
    queryFn: () => {
      return dietController.getDietPreference()
    },
  })
}
