import type { HealthStepsAdapter } from "@/shared/contracts/health"

export const healthStepsAdapter: HealthStepsAdapter = {
  source: null,
  isAvailable: async () => {
    return false
  },
  requestPermission: async () => {
    return false
  },
  readDailySteps: async () => {
    return []
  },
}
