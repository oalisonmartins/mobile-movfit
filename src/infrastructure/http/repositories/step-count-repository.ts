import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { StepCountRepository } from "@/shared/contracts/repositories/step-count-repository"
import type { DailyStepCount } from "@/shared/contracts/step-count"

export class HttpStepCountRepository implements StepCountRepository {
  constructor(private readonly api: AxiosInstance) {}

  async deleteStepCounts(): Promise<void> {
    try {
      await this.api.delete<void>("/step-counts/me")
    } catch (error) {
      throw toApiError(error)
    }
  }

  async syncStepCounts(days: DailyStepCount[]): Promise<void> {
    try {
      await this.api.put<void>("/step-counts/me", { days })
    } catch (error) {
      throw toApiError(error)
    }
  }
}
