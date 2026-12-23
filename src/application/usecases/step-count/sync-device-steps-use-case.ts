import { useStepSync } from "@/application/stores/step-sync"
import type { HealthStepsAdapter } from "@/shared/contracts/health"
import type { StepCountRepository } from "@/shared/contracts/repositories/step-count-repository"
import { getRecentDayStarts } from "@/shared/helpers/dates/get-recent-day-starts"

const FIRST_SYNC_DAYS = 30
const REGULAR_SYNC_DAYS = 14

export class SyncDeviceStepsUseCase {
  constructor(
    private readonly stepCountRepository: Pick<
      StepCountRepository,
      "syncStepCounts"
    >,
    private readonly steps: HealthStepsAdapter,
  ) {}

  async execute(): Promise<void> {
    const { source } = this.steps
    const {
      state: { lastSyncedAt },
      actions: { setLastSyncedAt },
    } = useStepSync.getState()

    if (!source) {
      return
    }

    const days = getRecentDayStarts(
      lastSyncedAt === null ? FIRST_SYNC_DAYS : REGULAR_SYNC_DAYS,
    )
    const dailySteps = await this.steps.readDailySteps(days)
    const daysWithSteps = dailySteps.filter(day => {
      return day.steps > 0
    })

    if (daysWithSteps.length > 0) {
      await this.stepCountRepository.syncStepCounts(
        daysWithSteps.map(day => {
          return { ...day, source }
        }),
      )
    }

    setLastSyncedAt(new Date().toISOString())
  }
}
