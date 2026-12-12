import { useState } from "react"
import { Platform } from "react-native"
import { healthStepsService } from "@/infrastructure/device/health-steps-service"
import { StepsPermissionDeniedError } from "@/infrastructure/http/errors/steps-permission-denied-error"
import { StepsUnavailableError } from "@/infrastructure/http/errors/steps-unavailable-error"
import { DisableStepsService } from "@/infrastructure/http/services/step-count/disable-steps-service"
import { EnableStepsService } from "@/infrastructure/http/services/step-count/enable-steps-service"
import { toast } from "@/infrastructure/lib/toast"
import { STEPS_COPY } from "@/presentation/copies/screens/steps"
import { useStepSync } from "@/presentation/stores/step-sync"

export const useStepAdjustment = () => {
  const isEnabled = useStepSync(({ state }) => state.isEnabled)
  const [isPending, setIsPending] = useState(false)

  const enable = async () => {
    setIsPending(true)

    try {
      await new EnableStepsService().execute()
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
      await new DisableStepsService().execute()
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
