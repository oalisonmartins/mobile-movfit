import type { UnitSystem } from "@/domain/enums/profile"
import type { HydrationGoalBreakdown } from "@/domain/types/hydration-goal-breakdown"
import { HydrationEntry } from "./hydration-entry"

export interface HydrationLog {
  id: string
  userId: string
  date: string
  unitSystem: UnitSystem
  targetConsumption: number
  totalConsumed: number
  goalBreakdown?: HydrationGoalBreakdown | null
}

export interface HydrationLogWithEntries extends HydrationLog {
  hydrationEntries: HydrationEntry[]
}
