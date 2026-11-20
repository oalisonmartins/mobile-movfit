import type { UnitSystem } from "@/enums/profile"

export interface HydrationProgress {
  id: string
  date: string
  unitSystem: UnitSystem
  targetConsumption: number
  totalRemaining: {
    amount: number
    inPercentage: number
  }
  totalConsumed: {
    amount: number
    inPercentage: number
  }
}
