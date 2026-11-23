import type { HealthStepsService } from "@/types/health-steps"

export const healthStepsService: HealthStepsService = {
  source: null,
  isAvailable: async () => false,
  requestPermission: async () => false,
  readDailySteps: async () => [],
}
