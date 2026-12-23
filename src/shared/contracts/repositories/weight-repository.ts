import type {
  GetWeightEvolutionInput,
  RegisterWeightInput,
} from "@/shared/contracts/inputs/weight"
import type { WeightEvolution, WeightLog } from "@/shared/types/weight"

export interface WeightRepository {
  getWeightEvolution(input?: GetWeightEvolutionInput): Promise<WeightEvolution>
  registerWeight(input: RegisterWeightInput): Promise<WeightLog>
}
