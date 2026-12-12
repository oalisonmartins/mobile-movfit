import { healthStepsService } from "@/infrastructure/device/health-steps-service"
import { useStepSync } from "@/presentation/stores/step-sync"
import { getRecentDayStarts } from "@/utils/dates/get-recent-day-starts"
import { SyncStepCountsService } from "./sync-step-counts-service"

const FIRST_SYNC_DAYS = 30
const REGULAR_SYNC_DAYS = 14

export class SyncDeviceStepsService {
  async execute(): Promise<void> {
    const { source } = healthStepsService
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
    const dailySteps = await healthStepsService.readDailySteps(days)
    const daysWithSteps = dailySteps.filter(day => day.steps > 0)

    if (daysWithSteps.length > 0) {
      const syncStepCountsService = new SyncStepCountsService()

      await syncStepCountsService.execute(
        daysWithSteps.map(day => ({ ...day, source })),
      )
    }

    setLastSyncedAt(new Date().toISOString())
  }
}
