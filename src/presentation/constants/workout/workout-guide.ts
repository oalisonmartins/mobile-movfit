import { REPS_IN_RESERVE_LEVELS } from "@/presentation/constants/reps-in-reserve"

export const SAMPLE_BARS = [
  { reps: 8, height: 18 },
  { reps: 9, height: 26 },
  { reps: 10, height: 34 },
]

export const BAR_RADIUS = 6 as const

export const INCREMENT_FLEX = 1.3 as const

export const INCREMENT_FONT_SIZE = 15 as const

export const CELL_HEIGHT = 40 as const

export const MARK_BORDER_WIDTH = 2 as const

export const LEVELS_COUNT = REPS_IN_RESERVE_LEVELS.length

export const FIRST_IDEAL_INDEX = REPS_IN_RESERVE_LEVELS.findIndex(level => {
  return level.isRecommended
})

export const IDEAL_COUNT = REPS_IN_RESERVE_LEVELS.filter(level => {
  return level.isRecommended
}).length

export const ROW_MIN_HEIGHT = 38 as const

export const WORKING_SET_CODE = "1" as const
