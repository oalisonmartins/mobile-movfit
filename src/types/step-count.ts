import type { StepCountSource } from "@/enums/health"

export interface DailyStepCount {
  date: string
  steps: number
  source: StepCountSource
}
