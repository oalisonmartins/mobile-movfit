import { type IconName } from "@/components/shared/icon"
import { type AreaName } from "@/constants/theme"
import { NextAction } from "@/types/next-action"
export const ICON_TILE_SIZE = 44 as const

export const ICON_TILE_RADIUS = 14 as const

export const TITLE_FONT_SIZE = 17 as const

export const VISUALS: Record<
  NextAction["kind"],
  { icon: IconName; area: AreaName }
> = {
  meal: { icon: "bowl", area: "diet" },
  workout: { icon: "dumbbell", area: "workout" },
  hydration: { icon: "droplet", area: "hydration" },
  done: { icon: "sparkle", area: "today" },
}
