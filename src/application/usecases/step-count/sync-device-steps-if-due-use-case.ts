import { useStepSync } from "@/application/stores/step-sync"
import { SyncDeviceStepsUseCase } from "@/application/usecases/step-count/sync-device-steps-use-case"

const SYNC_INTERVAL_IN_MS = 6 * 60 * 60 * 1000

function isSyncDue(lastSyncedAt: string | null) {
  return (
    lastSyncedAt === null ||
    Date.now() - new Date(lastSyncedAt).getTime() >= SYNC_INTERVAL_IN_MS
  )
}

export class SyncDeviceStepsIfDueUseCase {
  constructor(
    private readonly syncDeviceStepsUseCase: Pick<
      SyncDeviceStepsUseCase,
      "execute"
    >,
  ) {}

  async execute(): Promise<void> {
    const { isEnabled, lastSyncedAt } = useStepSync.getState().state

    if (!isEnabled || !isSyncDue(lastSyncedAt)) {
      return
    }

    await this.syncDeviceStepsUseCase.execute()
  }
}
