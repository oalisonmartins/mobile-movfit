import type { StepCountSource } from "@/shared/enums/health"

export interface DeviceDailySteps {
  date: string
  steps: number
}

export interface HealthStepsAdapter {
  source: StepCountSource | null
  isAvailable: () => Promise<boolean>
  requestPermission: () => Promise<boolean>
  readDailySteps: (days: Date[]) => Promise<DeviceDailySteps[]>
}
