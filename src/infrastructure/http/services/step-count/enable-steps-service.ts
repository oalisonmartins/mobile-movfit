import { healthStepsService } from "@/infrastructure/device/health-steps-service"
import { StepsPermissionDeniedError } from "@/infrastructure/http/errors/steps-permission-denied-error"
import { StepsUnavailableError } from "@/infrastructure/http/errors/steps-unavailable-error"
import { invalidateAfterStepsChange } from "@/infrastructure/lib/query/optimistic/steps"
import { useStepSync } from "@/presentation/stores/step-sync"
import { SyncDeviceStepsService } from "./sync-device-steps-service"

export class EnableStepsService {
  async execute(): Promise<void> {
    const isAvailable = await healthStepsService.isAvailable()

    if (!isAvailable) {
      throw new StepsUnavailableError()
    }

    const isGranted = await healthStepsService.requestPermission()

    if (!isGranted) {
      throw new StepsPermissionDeniedError()
    }

    const {
      actions: { setEnabled, setLastSyncedAt },
    } = useStepSync.getState()

    setEnabled(true)
    setLastSyncedAt(null)

    const syncDeviceStepsService = new SyncDeviceStepsService()

    await syncDeviceStepsService.execute()
    await invalidateAfterStepsChange()
  }
}
