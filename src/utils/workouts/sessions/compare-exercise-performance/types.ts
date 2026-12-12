import { UnitSystem } from "@/domain/enums/profile"
import { WorkoutSessionSet } from "@/domain/types/workout-session"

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
