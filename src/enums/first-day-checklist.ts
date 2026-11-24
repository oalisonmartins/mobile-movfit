export const FIRST_DAY_ITEMS = ["diet", "hydration", "workout"] as const

export type FirstDayItem = (typeof FIRST_DAY_ITEMS)[number]
