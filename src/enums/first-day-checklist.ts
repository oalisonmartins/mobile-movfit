export const FIRST_DAY_ITEMS = ["diet", "water", "workout"] as const

export type FirstDayItem = (typeof FIRST_DAY_ITEMS)[number]
