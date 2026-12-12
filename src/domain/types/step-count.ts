import type { StepCountSource } from "@/domain/enums/health"

export interface DailyStepCount {
  date: string
  steps: number
  source: StepCountSource
}
