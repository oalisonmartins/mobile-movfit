import type { StepCountSource } from "@/shared/enums/health"

export interface DailyStepCount {
  date: string
  steps: number
  source: StepCountSource
}
