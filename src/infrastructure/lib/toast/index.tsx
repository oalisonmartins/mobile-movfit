import { toast as sonnerToast } from "sonner-native"
import { ToastIcon } from "@/presentation/components/shared/toast-icon"

type ToastOptions = Parameters<typeof sonnerToast.error>[1]

interface UndoAction {
  label: string
  onClick: () => void
}

const showError = (message: string, options?: ToastOptions) =>
  sonnerToast.error(message, {
    duration: Number.POSITIVE_INFINITY,
    closeButton: true,
    ...options,
  })

const showRemoved = (message: string, action: UndoAction) =>
  sonnerToast(message, {
    icon: <ToastIcon kind="removed" />,
    action,
  })

export const toast = {
  success: sonnerToast.success,
  info: sonnerToast.info,
  error: showError,
  removed: showRemoved,
  dismiss: sonnerToast.dismiss,
}
