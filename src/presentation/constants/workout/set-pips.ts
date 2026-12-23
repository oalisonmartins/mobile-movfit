import { WEEKLY_SETS_RANGE } from "@/application/adapters/workout"

export const PIP_WIDTH = 7 as const

export const PIP_HEIGHT = 12 as const

export const PIP_RADIUS = 2 as const

export const RING_WIDTH = 1.5 as const

export const PIP_GAP = 2 as const

export const PIP_POSITIONS = Array.from(
  { length: WEEKLY_SETS_RANGE.max },
  (_, position) => {
    return position
  },
)

export const GOAL_MARKER_WIDTH = 1 as const

export const GOAL_MARKER_HEIGHT = 14 as const

export const MARKER_WIDTH = 1 as const

export const MARKER_HEIGHT = 14 as const

export const LABEL_WIDTH = 82 as const

export const VALUE_WIDTH = 56 as const
