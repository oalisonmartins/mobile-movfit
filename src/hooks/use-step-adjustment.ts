import { Platform } from "react-native"
import { STEPS_COPY } from "@/copies/screens/steps"
import {
  StepsPermissionDeniedError,
  StepsUnavailableError,
  useDisableStepSync,
  useEnableStepSync,
} from "@/hooks/mutations/profile/use-step-sync"
import { toast } from "@/lib/toast"
import { healthStepsService } from "@/services/health-steps-service"
import { useStepSyncStore } from "@/stores/step-sync"

export const useStepAdjustment = () => {
  const isEnabled = useStepSyncStore(state => state.isEnabled)
  const enableSteps = useEnableStepSync()
  const disableSteps = useDisableStepSync()
  const isPending = enableSteps.isPending || disableSteps.isPending

  const enable = () =>
    enableSteps.mutate(undefined, {
      onSuccess: () => toast.success(STEPS_COPY.enabled),
      onError: error => {
        if (error instanceof StepsUnavailableError) {
          toast.info(STEPS_COPY.unavailable)
          return
        }

        if (error instanceof StepsPermissionDeniedError) {
          toast.info(STEPS_COPY.permissionDenied)
          return
        }

        toast.error(STEPS_COPY.error)
      },
    })

  const disable = () =>
    disableSteps.mutate(undefined, {
      onSuccess: () => toast.success(STEPS_COPY.disabled),
      onError: () => toast.error(STEPS_COPY.error),
    })

  return {
    isSupported: healthStepsService.source !== null,
    isEnabled,
    description:
      Platform.OS === "ios"
        ? STEPS_COPY.appleDescription
        : STEPS_COPY.androidDescription,
    onChange: (shouldEnable: boolean) => {
      if (isPending) return
      if (shouldEnable) enable()
      else disable()
    },
  }
}
