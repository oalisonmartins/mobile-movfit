import type { UnitSystem } from "@/domain/enums/profile"

export interface WeightLog {
  id: string
  date: string
  weight: number
}

export interface WeightEvolution {
  unitSystem: UnitSystem
  totalLogs: number
  summary: {
    initialWeight: number
    currentWeight: number
    difference: number
    differenceInPercentage: number
  } | null
  history: WeightLog[]
}
