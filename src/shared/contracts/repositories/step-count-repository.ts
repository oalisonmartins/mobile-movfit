import type { DailyStepCount } from "@/shared/contracts/step-count"

export interface StepCountRepository {
  deleteStepCounts(): Promise<void>
  syncStepCounts(days: DailyStepCount[]): Promise<void>
}
