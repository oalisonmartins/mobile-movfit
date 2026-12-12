import type { StepCountSource } from "@/domain/enums/health"

export interface DeviceDailySteps {
  date: string
  steps: number
}

export interface HealthStepsService {
  source: StepCountSource | null
  isAvailable: () => Promise<boolean>
  requestPermission: () => Promise<boolean>
  readDailySteps: (days: Date[]) => Promise<DeviceDailySteps[]>
}
