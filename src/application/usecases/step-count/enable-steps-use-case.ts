import { StepsPermissionDeniedError } from "@/application/errors/steps-permission-denied-error"
import { StepsUnavailableError } from "@/application/errors/steps-unavailable-error"
import { invalidateAfterStepsChange } from "@/application/lib/query/optimistic/steps"
import { useStepSync } from "@/application/stores/step-sync"
import { SyncDeviceStepsUseCase } from "@/application/usecases/step-count/sync-device-steps-use-case"
import type { HealthStepsAdapter } from "@/shared/contracts/health"

export class EnableStepsUseCase {
  constructor(
    private readonly syncDeviceStepsUseCase: Pick<
      SyncDeviceStepsUseCase,
      "execute"
    >,
    private readonly steps: HealthStepsAdapter,
  ) {}

  async execute(): Promise<void> {
    const isAvailable = await this.steps.isAvailable()

    if (!isAvailable) {
      throw new StepsUnavailableError()
    }

    const isGranted = await this.steps.requestPermission()

    if (!isGranted) {
      throw new StepsPermissionDeniedError()
    }

    const {
      actions: { setEnabled, setLastSyncedAt },
    } = useStepSync.getState()

    setEnabled(true)
    setLastSyncedAt(null)

    await this.syncDeviceStepsUseCase.execute()
    await invalidateAfterStepsChange()
  }
}
