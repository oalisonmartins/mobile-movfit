import { useQuery } from "@tanstack/react-query"
import { GetWeightEvolutionService } from "@/infrastructure/http/services/weight/get-weight-evolution-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useWeightEvolution = (from?: string, to?: string) =>
  useQuery({
    queryKey: keys.weights.evolution(from, to),
    queryFn: () => new GetWeightEvolutionService().execute({ from, to }),
  })
