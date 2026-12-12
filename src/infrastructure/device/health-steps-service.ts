import type { HealthStepsService } from "@/domain/types/health-steps"

export const healthStepsService: HealthStepsService = {
  source: null,
  isAvailable: async () => false,
  requestPermission: async () => false,
  readDailySteps: async () => [],
}
