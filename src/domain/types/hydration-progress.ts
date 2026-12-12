import type { UnitSystem } from "@/domain/enums/profile"
import type { HydrationGoalBreakdown } from "@/domain/types/hydration-goal-breakdown"

export interface HydrationProgress {
  id: string
  date: string
  unitSystem: UnitSystem
  targetConsumption: number
  goalBreakdown?: HydrationGoalBreakdown | null
  totalRemaining: {
    amount: number
    inPercentage: number
  }
  totalConsumed: {
    amount: number
    inPercentage: number
  }
}
