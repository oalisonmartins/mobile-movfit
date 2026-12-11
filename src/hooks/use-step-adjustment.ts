import { useState } from "react"
import { Platform } from "react-native"
import { STEPS_COPY } from "@/copies/screens/steps"
import { toast } from "@/lib/toast"
import { healthStepsService } from "@/services/health-steps-service"
import {
  StepsPermissionDeniedError,
  StepsUnavailableError,
  stepAdjustmentService,
} from "@/services/step-adjustment-service"
import { useStepSync } from "@/stores/step-sync"

export const useStepAdjustment = () => {
  const isEnabled = useStepSync(({ state }) => state.isEnabled)
  const [isPending, setIsPending] = useState(false)

  const enable = async () => {
    setIsPending(true)

    try {
      await stepAdjustmentService.enable()
      toast.success(STEPS_COPY.enabled)
    } catch (error) {
      if (error instanceof StepsUnavailableError) {
        toast.info(STEPS_COPY.unavailable)
        return
      }

      if (error instanceof StepsPermissionDeniedError) {
        toast.info(STEPS_COPY.permissionDenied)
        return
      }

      toast.error(STEPS_COPY.error)
    } finally {
      setIsPending(false)
    }
  }

  const disable = async () => {
    setIsPending(true)

    try {
      await stepAdjustmentService.disable()
      toast.success(STEPS_COPY.disabled)
    } catch {
      toast.error(STEPS_COPY.error)
    } finally {
      setIsPending(false)
    }
  }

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
