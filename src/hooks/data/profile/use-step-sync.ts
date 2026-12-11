import { useMutation } from "@tanstack/react-query"
import { invalidateAfterStepsChange } from "@/lib/query/optimistic/steps"
import { healthStepsService } from "@/services/health-steps-service"
import { stepCountService } from "@/services/step-count-service"
import { stepSyncService } from "@/services/step-sync-service"
import { useStepSync } from "@/stores/step-sync"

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
}

const disableSteps = async () => {
  const {
    actions: { setEnabled, setLastSyncedAt },
  } = useStepSync.getState()

  await stepCountService.removeAll()
  setEnabled(false)
  setLastSyncedAt(null)
}

export const useEnableStepSync = () =>
  useMutation({
    mutationFn: enableSteps,
    onSuccess: invalidateAfterStepsChange,
  })

export const useDisableStepSync = () =>
  useMutation({
    mutationFn: disableSteps,
    onSuccess: invalidateAfterStepsChange,
  })
