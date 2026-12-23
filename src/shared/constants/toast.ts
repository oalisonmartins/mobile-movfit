import type { IconName } from "@/shared/types/icon"
import { ToastKind } from "@/shared/types/toast"

export const TOAST_MIN_HEIGHT = 56 as const
export const BLOCK_SIZE = 32 as const
export const ICON_SIZE = 17 as const
export const ICON_STROKE_WIDTH = 2.4 as const

export const ICON_BY_KIND: Record<ToastKind, IconName> = {
  success: "check",
  error: "alert",
  info: "info",
  warning: "alert",
  removed: "trash",
}
