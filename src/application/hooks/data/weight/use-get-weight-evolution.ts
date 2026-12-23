import { useQuery } from "@tanstack/react-query"
import { weightController } from "@/application/controllers/weight-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetWeightEvolution(from?: string, to?: string) {
  return useQuery({
    queryKey: keys.weights.evolution(from, to),
    queryFn: () => {
      return weightController.getWeightEvolution({ from, to })
    },
  })
}
