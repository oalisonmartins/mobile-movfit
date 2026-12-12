import type { UnitSystem } from "@/domain/enums/profile"
import type { WeightLog } from "./weight"

export interface WeeklySummaryGoal {
  consumed: number
  target: number
}

export interface WeeklySummaryDay {
  date: string
  isFuture: boolean
  calories: WeeklySummaryGoal | null
  hydration: WeeklySummaryGoal | null
}

export interface WeeklySummary {
  days: WeeklySummaryDay[]
  weightHistory: WeightLog[]
  unitSystem: UnitSystem
}
