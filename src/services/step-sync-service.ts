import { healthStepsService } from "@/services/health-steps-service"
import { stepCountService } from "@/services/step-count-service"
import { useStepSync } from "@/stores/step-sync"
import { getRecentDayStarts } from "@/utils/dates/get-recent-day-starts"

const FIRST_SYNC_DAYS = 30
const REGULAR_SYNC_DAYS = 14
const SYNC_INTERVAL_IN_MS = 6 * 60 * 60 * 1000

const isDue = (lastSyncedAt: string | null) =>
  lastSyncedAt === null ||
  Date.now() - new Date(lastSyncedAt).getTime() >= SYNC_INTERVAL_IN_MS

export const stepSyncService = {
  syncNow: async () => {
    const { source } = healthStepsService
    const {
      state: { lastSyncedAt },
      actions: { setLastSyncedAt },
    } = useStepSync.getState()

    if (!source) return

    const days = getRecentDayStarts(
      lastSyncedAt === null ? FIRST_SYNC_DAYS : REGULAR_SYNC_DAYS,
    )
    const dailySteps = await healthStepsService.readDailySteps(days)
    const daysWithSteps = dailySteps.filter(day => day.steps > 0)

    if (daysWithSteps.length > 0) {
      await stepCountService.sync(
        daysWithSteps.map(day => ({ ...day, source })),
      )
    }

    setLastSyncedAt(new Date().toISOString())
  },
  syncIfDue: async () => {
    const { isEnabled, lastSyncedAt } = useStepSync.getState().state

    if (!isEnabled || !isDue(lastSyncedAt)) return

    await stepSyncService.syncNow()
  },
}
