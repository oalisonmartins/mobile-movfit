import { fontSize } from "@/constants/theme"

export const DIMENSIONS = {
  sm: { width: 30, height: 30, radius: 9, fontSize: fontSize.base },
  md: { width: 40, height: 40, radius: 12, fontSize: fontSize.lg },
  lg: { width: 42, height: 48, radius: 14, fontSize: 17 },
} as const

export const REST_BORDER_WIDTH = 1.5 as const
