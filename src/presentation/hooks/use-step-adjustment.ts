import { useState } from "react"
import { Platform } from "react-native"
import { stepCountController } from "@/application/controllers/step-count-controller"
import { StepsPermissionDeniedError } from "@/application/errors/steps-permission-denied-error"
import { StepsUnavailableError } from "@/application/errors/steps-unavailable-error"
import { useStepSync } from "@/application/stores/step-sync"
import { STEPS_COPY } from "@/presentation/copies/screens/steps"
import { toast } from "@/shared/lib/toast"

export function useStepAdjustment() {
  const isEnabled = useStepSync(({ state }) => {
    return state.isEnabled
  })
  const [isPending, setIsPending] = useState(false)

  async function enable() {
    setIsPending(true)

    try {
      await stepCountController.enableSteps()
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

  async function disable() {
    setIsPending(true)

    try {
      await stepCountController.disableSteps()
      toast.success(STEPS_COPY.disabled)
    } catch {
      toast.error(STEPS_COPY.error)
    } finally {
      setIsPending(false)
    }
  }

  return {
    isSupported: stepCountController.source !== null,
    isEnabled,
    description:
      Platform.OS === "ios"
        ? STEPS_COPY.appleDescription
        : STEPS_COPY.androidDescription,
    onChange: (shouldEnable: boolean) => {
      if (isPending) {
        return
      }
      if (shouldEnable) {
        enable()
      } else disable()
    },
  }
}
