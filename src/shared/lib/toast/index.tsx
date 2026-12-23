import { toast as sonnerToast } from "sonner-native"
import { ToastIcon } from "@/shared/components/toast-icon"

type ToastOptions = Parameters<typeof sonnerToast.error>[1]

interface UndoAction {
  label: string
  onClick: () => void
}

function showError(message: string, options?: ToastOptions) {
  return sonnerToast.error(message, {
    duration: Number.POSITIVE_INFINITY,
    closeButton: true,
    ...options,
  })
}

function showRemoved(message: string, action: UndoAction) {
  return sonnerToast(message, {
    icon: <ToastIcon kind="removed" />,
    action,
  })
}

export const toast = {
  success: sonnerToast.success,
  info: sonnerToast.info,
  error: showError,
  removed: showRemoved,
  dismiss: sonnerToast.dismiss,
}
