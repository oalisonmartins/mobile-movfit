import { type IconName } from "@/components/shared/icon"
import { type AppNotification } from "@/types/notification"

export const ICON_TILE_SIZE = 36 as const

export const ICON_TILE_RADIUS = 12 as const

export const ICON_SIZE = 18 as const

export const ICONS: Record<AppNotification["type"], IconName> = {
  weight: "scale",
  hydration: "droplet",
  workout: "dumbbell",
  target: "sparkle",
  meal: "utensils",
  summary: "calendar",
}
