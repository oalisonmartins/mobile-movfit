import type { UnitSystem } from "@/shared/enums/profile"
import type { HydrationGoalBreakdown } from "@/shared/types/hydration-goal-breakdown"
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
