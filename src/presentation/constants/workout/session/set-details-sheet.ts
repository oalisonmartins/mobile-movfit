import { REPS_IN_RESERVE_OPTIONS } from "@/presentation/constants/set-details"

export const BADGE_SIZE = 44 as const

export const BADGE_RADIUS = 14 as const

export const BADGE_FONT_SIZE = 18 as const

export const TITLE_FONT_SIZE = 20 as const

export const FIELD_RADIUS = 16 as const

export const INPUT_MIN_HEIGHT = 40 as const

export const INPUT_LINE_HEIGHT = 20 as const

export const SUGGESTION_HEIGHT = 34 as const

export const OPTION_HEIGHT = 56 as const

export const OPTION_RADIUS = 16 as const

export const OPTION_GAP = 6 as const

export const VALUE_FONT_SIZE = 18 as const

export const CAPTION_FONT_SIZE = 10.5 as const

export const SELECTED_BORDER_WIDTH = 2 as const

export const MARK_BORDER_WIDTH = 2 as const

export const IDEAL_COUNT = REPS_IN_RESERVE_OPTIONS.filter(option => {
  return option.isIdeal
}).length
