export interface WeightLog {
  id: string
  date: string
  weightInKg: number
}

export interface WeightEvolution {
  totalLogs: number
  summary: {
    initialWeightInKg: number
    currentWeightInKg: number
    differenceInKg: number
    differenceInPercentage: number
  } | null
  history: WeightLog[]
}
