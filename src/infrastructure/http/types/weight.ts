import type { WeightEvolution, WeightLog } from "@/domain/types/weight"

export interface RegisterWeightInput {
  weight: number
  date: string
}

export interface GetWeightEvolutionInput {
  from?: string
  to?: string
}

export interface WeightLogResponse {
  weightLog: WeightLog
}

export interface WeightEvolutionResponse {
  weightEvolution: WeightEvolution
}
