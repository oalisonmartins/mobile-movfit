export interface HydrationProgress {
  id: string
  date: string
  targetConsumptionInMl: number
  totalRemaining: {
    inMl: number
    inPercentage: number
  }
  totalConsumed: {
    inMl: number
    inPercentage: number
  }
}
