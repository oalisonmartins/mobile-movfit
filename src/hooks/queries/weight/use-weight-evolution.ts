import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { weightService } from "@/services/weight-service"

export const useWeightEvolution = (from?: string, to?: string) =>
  useQuery({
    queryKey: keys.weights.evolution(from, to),
    queryFn: () => weightService.getEvolution(from, to),
  })
