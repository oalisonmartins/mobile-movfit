import { invalidateAfterStepsChange } from "@/lib/query/optimistic/steps"
import { useStepSync } from "@/stores/step-sync"
import { healthStepsService } from "./health-steps-service"
import { stepCountService } from "./step-count-service"
import { stepSyncService } from "./step-sync-service"

export class StepsUnavailableError extends Error {}

export class StepsPermissionDeniedError extends Error {}

const enableSteps = async () => {
  const isAvailable = await healthStepsService.isAvailable()

  if (!isAvailable) throw new StepsUnavailableError()

  const isGranted = await healthStepsService.requestPermission()

  if (!isGranted) throw new StepsPermissionDeniedError()

  const {
    actions: { setEnabled, setLastSyncedAt },
  } = useStepSync.getState()

  setEnabled(true)
  setLastSyncedAt(null)
  await stepSyncService.syncNow()
  await invalidateAfterStepsChange()
}

const disableSteps = async () => {
  const {
    actions: { setEnabled, setLastSyncedAt },
  } = useStepSync.getState()

  await stepCountService.removeAll()
  setEnabled(false)
  setLastSyncedAt(null)
  await invalidateAfterStepsChange()
}

export const stepAdjustmentService = {
  enable: enableSteps,
  disable: disableSteps,
}
