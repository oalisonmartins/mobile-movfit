import { UnitSystem } from "@/shared/enums/profile"
import { WorkoutSessionSet } from "@/shared/types/workout-session"

export type PerformanceTrend = "up" | "same" | "down"

export type PerformanceComparison = {
  trend: PerformanceTrend
  label: string
}

export type ComparePerformanceInput = {
  currentSets: WorkoutSessionSet[]
  previousSets: WorkoutSessionSet[]
  unitSystem: UnitSystem
}
