export const STATUS_SIZE = 28 as const

export const CHECK_SIZE = 15 as const

export const CHECK_STROKE_WIDTH = 3 as const

export const SPINNER_BORDER_WIDTH = 3 as const

export const ITEM_MIN_HEIGHT = 56 as const

export const RING_SIZE = 148 as const

export const RING_STROKE = 6 as const

export const RING_RADIUS = (RING_SIZE - RING_STROKE * 2) / 2 + RING_STROKE / 2

export const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export const ARC_LENGTH = RING_CIRCUMFERENCE * 0.66

export const SYMBOL_HEIGHT = 52 as const

export const ROTATION_DURATION = 1400 as const

export const ITEM_DONE_INTERVAL = 400 as const

export const ITEMS_DONE_BEFORE_RESPONSE = 2 as const
