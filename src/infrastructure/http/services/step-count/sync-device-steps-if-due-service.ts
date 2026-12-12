import { useStepSync } from "@/presentation/stores/step-sync"
import { SyncDeviceStepsService } from "./sync-device-steps-service"

const SYNC_INTERVAL_IN_MS = 6 * 60 * 60 * 1000

const isSyncDue = (lastSyncedAt: string | null) =>
  lastSyncedAt === null ||
  Date.now() - new Date(lastSyncedAt).getTime() >= SYNC_INTERVAL_IN_MS

export class SyncDeviceStepsIfDueService {
  async execute(): Promise<void> {
    const { isEnabled, lastSyncedAt } = useStepSync.getState().state

    if (!isEnabled || !isSyncDue(lastSyncedAt)) {
      return
    }

    const syncDeviceStepsService = new SyncDeviceStepsService()

    await syncDeviceStepsService.execute()
  }
}
